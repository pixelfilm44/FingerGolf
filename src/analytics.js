// ============================================================
// ANALYTICS — PostHog client-side tracking for Golf Realms
// Tracks users, holes played, and daily retention.
//
// Setup:
//   1. Create a free project at https://posthog.com
//   2. Copy your Project API Key (starts with "phc_")
//   3. Either set VITE_POSTHOG_KEY in `.env.local` OR paste it into
//      DEFAULT_POSTHOG_KEY below, then rebuild & deploy.
// ============================================================

const DEFAULT_POSTHOG_KEY = '';
const DEFAULT_POSTHOG_HOST = 'https://us.i.posthog.com';
const META_STORAGE_KEY = 'finger_golf_analytics_meta_v1';

let initialized = false;
let enabled = false;
let sessionHolesStarted = 0;
let sessionHolesCompleted = 0;
let holeStartedAtMs = 0;

function getTodayDateString() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function diffDays(startDateStr, endDateStr) {
  const start = new Date(`${startDateStr}T00:00:00`);
  const end = new Date(`${endDateStr}T00:00:00`);
  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) return 0;
  return Math.max(0, Math.round((end.getTime() - start.getTime()) / 86400000));
}

function detectPlatform() {
  const ua = navigator.userAgent || '';
  const isIOS =
    /iPad|iPhone|iPod/.test(ua) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  if (isIOS) return 'ios';
  if (/Android/i.test(ua)) return 'android';
  return 'desktop';
}

function isStandalonePwa() {
  return (
    Boolean(window.matchMedia?.('(display-mode: standalone)').matches) ||
    window.navigator.standalone === true
  );
}

function loadAndUpdateVisitorMeta() {
  const today = getTodayDateString();
  let meta = {
    firstSeenDate: today,
    lastSeenDate: today,
    visitCount: 0,
    activeDays: 0,
  };

  try {
    const raw = localStorage.getItem(META_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed.firstSeenDate === 'string') {
        meta = { ...meta, ...parsed };
      }
    }
  } catch {
    // Ignore storage access errors (private mode, etc.)
  }

  const isFirstVisit = meta.visitCount === 0;
  const isNewDay = isFirstVisit || meta.lastSeenDate !== today;
  meta.visitCount += 1;
  if (isNewDay) {
    meta.activeDays += 1;
    meta.lastSeenDate = today;
  }

  try {
    localStorage.setItem(META_STORAGE_KEY, JSON.stringify(meta));
  } catch {
    // Ignore storage quota errors
  }

  const daysSinceFirstSeen = diffDays(meta.firstSeenDate, today);
  return {
    first_seen_date: meta.firstSeenDate,
    days_since_first_seen: daysSinceFirstSeen,
    is_returning_user: !isFirstVisit,
    is_returning_day: daysSinceFirstSeen > 0,
    visit_count: meta.visitCount,
    active_days_count: meta.activeDays,
  };
}

/**
 * Loads the official PostHog browser SDK asynchronously with an inline stub queue
 * so events captured before the script finishes loading are preserved and flushed.
 */
function loadPostHogSnippet(apiKey, apiHost) {
  if (window.posthog && window.posthog.__loaded) return;

  // Official PostHog lightweight queue stub
  (function (t, e) {
    let o, n, p, r;
    if (!e.__SV) {
      window.posthog = e;
      e._i = [];
      e.init = function (i, s, a) {
        function g(tObj, eName) {
          const parts = eName.split('.');
          if (parts.length === 2) {
            tObj = tObj[parts[0]];
            eName = parts[1];
          }
          tObj[eName] = function () {
            tObj.push([eName].concat(Array.prototype.slice.call(arguments, 0)));
          };
        }
        p = t.createElement('script');
        p.type = 'text/javascript';
        p.crossOrigin = 'anonymous';
        p.async = true;
        p.src = s.api_host.replace('.i.posthog.com', '-assets.i.posthog.com') + '/static/array.js';
        r = t.getElementsByTagName('script')[0];
        if (r && r.parentNode) {
          r.parentNode.insertBefore(p, r);
        } else {
          t.head.appendChild(p);
        }
        let u = e;
        if (void 0 !== a) {
          u = e[a] = [];
        } else {
          a = 'posthog';
        }
        u.people = u.people || [];
        u.toString = function (short) {
          let str = 'posthog';
          if (a !== 'posthog') str += '.' + a;
          if (!short) str += ' (stub)';
          return str;
        };
        u.people.toString = function () {
          return u.toString(1) + '.people (stub)';
        };
        o =
          'init capture register register_once unregister opt_in_capturing opt_out_capturing has_opted_in_capturing has_opted_out_capturing reset isFeatureEnabled onFeatureFlags getFeatureFlag getFeatureFlagPayload reloadFeatureFlags group identify setPersonProperties setPersonPropertiesForFlags resetPersonPropertiesForFlags setGroupPropertiesForFlags resetGroupPropertiesForFlags get_distinct_id getGroups get_session_id get_session_replay_url alias set_config startSessionRecording stopSessionRecording sessionRecordingStarted captureException loadToolbar get_property getSessionProperty createPersonProfile'.split(
            ' '
          );
        for (n = 0; n < o.length; n++) g(u, o[n]);
        e._i.push([i, s, a]);
      };
      e.__SV = 1;
    }
  })(document, window.posthog || []);

  window.posthog.init(apiKey, {
    api_host: apiHost,
    person_profiles: 'identified_only',
    persistence: 'localStorage+cookie',
    capture_pageview: true,
    capture_pageleave: true,
    autocapture: false,
    disable_session_recording: true,
  });
}

function capture(eventName, props = {}) {
  if (import.meta.env.DEV && !enabled) {
    console.debug(`[analytics] ${eventName}`, props);
    return;
  }
  if (!enabled || !window.posthog) return;
  try {
    window.posthog.capture(eventName, props);
  } catch {
    // Never let analytics errors interrupt gameplay
  }
}

export function initAnalytics({ hasSavedRound = false, maxUnlockedHole = 1 } = {}) {
  if (initialized) return;
  initialized = true;

  const apiKey = (import.meta.env.VITE_POSTHOG_KEY || DEFAULT_POSTHOG_KEY || '').trim();
  const apiHost = (import.meta.env.VITE_POSTHOG_HOST || DEFAULT_POSTHOG_HOST).trim().replace(/\/+$/, '');
  const visitorMeta = loadAndUpdateVisitorMeta();

  const superProps = {
    platform: detectPlatform(),
    is_pwa: isStandalonePwa(),
    first_seen_date: visitorMeta.first_seen_date,
    is_returning_user: visitorMeta.is_returning_user,
    days_since_first_seen: visitorMeta.days_since_first_seen,
  };

  if (apiKey && !apiKey.startsWith('phc_your_')) {
    enabled = true;
    loadPostHogSnippet(apiKey, apiHost);
    window.posthog.register(superProps);
  } else if (import.meta.env.DEV) {
    console.info(
      '[analytics] PostHog key not configured. Set VITE_POSTHOG_KEY in .env.local (or DEFAULT_POSTHOG_KEY in src/analytics.js) to send events.'
    );
  }

  capture('game_loaded', {
    ...visitorMeta,
    has_saved_round: hasSavedRound,
    max_unlocked_hole: maxUnlockedHole,
  });
}

export function trackGameStarted({ gameMode = 'solo', holeId = 1, isContinue = false } = {}) {
  capture('game_started', {
    game_mode: gameMode,
    start_hole_id: holeId,
    is_continue: isContinue,
  });
}

export function trackHoleStarted({
  holeId,
  holeName,
  par,
  gameMode = 'solo',
  isReplay = false,
} = {}) {
  sessionHolesStarted += 1;
  holeStartedAtMs = performance.now();
  capture('hole_started', {
    hole_id: holeId,
    hole_name: holeName,
    par,
    game_mode: gameMode,
    is_replay: isReplay,
    session_holes_started: sessionHolesStarted,
  });
}

export function trackHoleCompleted({
  holeId,
  holeName,
  par,
  strokes,
  passed = true,
  gameMode = 'solo',
  vsResult = null,
  pirateStrokes = null,
} = {}) {
  sessionHolesCompleted += 1;
  const durationSec =
    holeStartedAtMs > 0 ? Math.max(1, Math.round((performance.now() - holeStartedAtMs) / 1000)) : null;

  const props = {
    hole_id: holeId,
    hole_name: holeName,
    par,
    strokes,
    vs_par: strokes - par,
    passed,
    is_hole_in_one: strokes === 1,
    game_mode: gameMode,
    duration_sec: durationSec,
    session_holes_completed: sessionHolesCompleted,
  };

  if (gameMode === 'vs') {
    props.vs_result = vsResult;
    props.pirate_strokes = pirateStrokes;
  }

  capture('hole_completed', props);
}

export function trackHoleRestarted({ holeId, strokes = 0, gameMode = 'solo' } = {}) {
  capture('hole_restarted', {
    hole_id: holeId,
    strokes_before_restart: strokes,
    game_mode: gameMode,
  });
}

export function trackRoundCompleted({
  gameMode = 'solo',
  totalStrokes,
  vsPar = null,
  pirateTotal = null,
  result = null,
} = {}) {
  const props = {
    game_mode: gameMode,
    total_strokes: totalStrokes,
    session_holes_completed: sessionHolesCompleted,
  };
  if (gameMode === 'solo') {
    props.vs_par = vsPar;
  } else {
    props.pirate_total = pirateTotal;
    props.vs_result = result;
  }
  capture('round_completed', props);
}

export function trackGameShared({ holeId, strokes, platform } = {}) {
  capture('game_shared', {
    hole_id: holeId,
    strokes,
    platform,
  });
}

export function trackInstallPromptOpened({ platform } = {}) {
  capture('install_prompt_opened', { platform });
}

export function trackAppInstalled({ platform } = {}) {
  capture('app_installed', { platform });
}

export function getAnalyticsSessionStats() {
  return {
    enabled,
    sessionHolesStarted,
    sessionHolesCompleted,
  };
}
