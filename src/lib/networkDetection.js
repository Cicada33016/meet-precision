export const QUALITY_TIERS = {
  LOW: 'low',
  MED: 'med',
  HIGH: 'high'
};

// Evidence-based threshold constants
const CONSTRAINED_MAX_DOWNLINK = 2.0; // Mbps
const MODERATE_MAX_DOWNLINK = 8.0;   // Mbps
const CONSTRAINED_MIN_RTT = 250;      // ms

/**
 * Micro-throughput probe against /images/probe.bin (32 KB)
 */
export async function measureThroughputProbe() {
  if (typeof window === 'undefined') return { downlinkMbps: 10, rttMs: 20, success: false };

  try {
    const t0 = performance.now();
    const res = await fetch(`/images/probe.bin?_t=${Date.now()}`, {
      cache: 'no-store',
      headers: { 'Cache-Control': 'no-cache' }
    });
    if (!res.ok) throw new Error('Probe fetch failed');
    const buffer = await res.arrayBuffer();
    const elapsed = Math.max(1, performance.now() - t0);
    const bytes = buffer.byteLength;
    const bits = bytes * 8;
    const downlinkMbps = (bits / (elapsed / 1000)) / (1024 * 1024);
    return { downlinkMbps, rttMs: elapsed, success: true };
  } catch (err) {
    return { downlinkMbps: null, rttMs: null, success: false };
  }
}

/**
 * Determine device form factor category
 */
export function getDeviceCategory() {
  if (typeof window === 'undefined') return 'desktop';
  const width = window.innerWidth;
  const isTouch = typeof navigator !== 'undefined' && navigator.maxTouchPoints > 1;

  if (width <= 768) return 'mobile';
  if (width <= 1200 || (isTouch && width <= 1366)) return 'tablet';
  return 'desktop';
}

/**
 * Evaluates client network, device capabilities, viewport, and DPR to select initial tier
 */
export async function evaluateQualityTier() {
  if (typeof window === 'undefined') return { tier: QUALITY_TIERS.LOW, reason: 'ssr' };

  const conn = typeof navigator !== 'undefined' ? navigator.connection : null;
  const devMem = typeof navigator !== 'undefined' ? navigator.deviceMemory || 8 : 8;
  const cores = typeof navigator !== 'undefined' ? navigator.hardwareConcurrency || 4 : 4;
  const dpr = typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1;
  const device = getDeviceCategory();
  const width = window.innerWidth;

  // 1. Immediate constraint overrides
  if (conn?.saveData) {
    return { tier: QUALITY_TIERS.LOW, reason: 'saveData-active' };
  }
  if (conn && ['slow-2g', '2g', '3g'].includes(conn.effectiveType)) {
    return { tier: QUALITY_TIERS.LOW, reason: 'effectiveType-constrained' };
  }

  // 2. Measure actual throughput via micro-probe
  const probe = await measureThroughputProbe();
  const estDownlink = probe.downlinkMbps ?? conn?.downlink ?? 10;
  const estRtt = probe.rttMs ?? conn?.rtt ?? 40;

  // 3. Network Classification
  let networkClass = 'MODERATE';
  if (estDownlink < CONSTRAINED_MAX_DOWNLINK || estRtt > CONSTRAINED_MIN_RTT) {
    networkClass = 'CONSTRAINED';
  } else if (estDownlink >= MODERATE_MAX_DOWNLINK && estRtt < 100) {
    networkClass = 'FAST';
  }

  // 4. Mobile Devices: Always use LOW for zero-stall temporal smoothness
  if (device === 'mobile') {
    return { tier: QUALITY_TIERS.LOW, reason: 'mobile-optimized', networkClass, estDownlink };
  }

  // 5. Tablet or constrained hardware
  if (device === 'tablet' || devMem <= 4 || cores <= 2) {
    return {
      tier: networkClass === 'CONSTRAINED' ? QUALITY_TIERS.LOW : QUALITY_TIERS.MED,
      reason: 'tablet-memory-bound',
      networkClass,
      estDownlink
    };
  }

  // 6. Desktop
  if (networkClass === 'CONSTRAINED') {
    return { tier: QUALITY_TIERS.LOW, reason: 'desktop-constrained-network', networkClass, estDownlink };
  }
  if (networkClass === 'MODERATE') {
    return { tier: QUALITY_TIERS.MED, reason: 'desktop-moderate-network', networkClass, estDownlink };
  }

  // FAST network + desktop: Only select HIGH if viewport and DPR actually benefit
  if (width >= 1440 && dpr >= 1.25 && devMem >= 8) {
    return { tier: QUALITY_TIERS.HIGH, reason: 'desktop-high-fidelity', networkClass, estDownlink };
  }

  return { tier: QUALITY_TIERS.MED, reason: 'desktop-standard', networkClass, estDownlink };
}

/**
 * Creates an ongoing network listener with hysteresis for in-place hot upgrading
 */
export function createBandwidthMonitor({ onUpgradeCandidate, onDowngradeAlert }) {
  if (typeof window === 'undefined') return () => {};

  let consecutiveHighScores = 0;
  const REQUIRED_CONSECUTIVE = 2; // Hysteresis to avoid oscillation

  const checkConnection = async () => {
    const conn = typeof navigator !== 'undefined' ? navigator.connection : null;
    if (conn?.saveData || (conn && ['slow-2g', '2g', '3g'].includes(conn.effectiveType))) {
      consecutiveHighScores = 0;
      if (onDowngradeAlert) onDowngradeAlert('network-throttled');
      return;
    }

    const probe = await measureThroughputProbe();
    const speed = probe.downlinkMbps ?? conn?.downlink ?? 10;
    const rtt = probe.rttMs ?? conn?.rtt ?? 40;

    if (speed >= MODERATE_MAX_DOWNLINK && rtt < 120) {
      consecutiveHighScores++;
      if (consecutiveHighScores >= REQUIRED_CONSECUTIVE) {
        if (onUpgradeCandidate) onUpgradeCandidate({ speed, rtt });
      }
    } else if (speed < CONSTRAINED_MAX_DOWNLINK || rtt > CONSTRAINED_MIN_RTT) {
      consecutiveHighScores = 0;
      if (onDowngradeAlert) onDowngradeAlert('network-degraded');
    } else {
      consecutiveHighScores = 0;
    }
  };

  // Run periodic check every 5 seconds
  const intervalId = setInterval(checkConnection, 5000);

  // Also listen for immediate connection change event
  if (typeof navigator !== 'undefined' && navigator.connection) {
    navigator.connection.addEventListener('change', checkConnection);
  }

  return () => {
    clearInterval(intervalId);
    if (typeof navigator !== 'undefined' && navigator.connection) {
      navigator.connection.removeEventListener('change', checkConnection);
    }
  };
}
