/**
 * A repeating timer that keeps its pace when the tab is in the background.
 * Browsers slow normal timers in hidden tabs (down to once a minute), which
 * would delay ringing; timers inside a Web Worker aren't slowed that way.
 * Falls back to a plain setInterval if workers aren't available.
 * Returns a function that stops it.
 */
export function startTicker(callback: () => void, ms: number): () => void {
  if (typeof Worker !== "undefined" && typeof Blob !== "undefined" && typeof URL !== "undefined") {
    try {
      const src = `setInterval(() => postMessage(0), ${Math.max(100, Math.round(ms))});`;
      const url = URL.createObjectURL(new Blob([src], { type: "text/javascript" }));
      const worker = new Worker(url);
      URL.revokeObjectURL(url);
      worker.onmessage = () => callback();
      return () => worker.terminate();
    } catch {
      /* fall through to a normal timer */
    }
  }
  const id = setInterval(callback, ms);
  return () => clearInterval(id);
}
