let timeout = null;
let listeners = [];
let isManualLogout = false;
let hasExpired = false;

const IDLE_TIME = 5 * 60 * 1000; // 5 minute

export function startSessionMonitor(onExpire) {
  // reset everything on fresh login
  stopSessionMonitor(true);
  isManualLogout = false;
  hasExpired = false;

  scheduleTimeout(onExpire);

  const events = ["click", "mousemove", "keydown", "scroll"];

  events.forEach(event => {
    const handler = () => scheduleTimeout(onExpire);
    window.addEventListener(event, handler);
    listeners.push({ event, handler });
  });
}

export function stopSessionMonitor(manual = false) {
  isManualLogout = manual;

  if (timeout) {
    clearTimeout(timeout);
    timeout = null;
  }

  listeners.forEach(({ event, handler }) => {
    window.removeEventListener(event, handler);
  });

  listeners = [];
}

function scheduleTimeout(onExpire) {
  if (hasExpired) return;

  if (timeout) {
    clearTimeout(timeout);
  }

  timeout = setTimeout(() => {
    if (hasExpired) return;

    hasExpired = true;

    // stop everything first
    stopSessionMonitor(false);

    if (!isManualLogout) {
      alert("Session expired. Please login again.");
    }

    onExpire();
  }, IDLE_TIME);
}
