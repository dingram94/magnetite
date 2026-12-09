// What the floating sidebar's and the floating top bar's pages share.
import { useEffect, useRef, useState } from "react";

/**
 * A floating panel's page (`float`): true while it slides out, just before
 * its window hides (`Engine::hide_sliding` says so and hides the window when
 * the slide is over). Shown again before that, the slide ends and `again`
 * runs, so the slide-in plays: the window never hid, and the page saw no
 * new appearance.
 */
export function useFloatLeaving(float: boolean, again: () => void): boolean {
  const [leaving, setLeaving] = useState(false);
  const was = useRef(false);
  const onAgain = useRef(again);
  onAgain.current = again;
  useEffect(() => {
    if (!float) return;
    window.__magnetite.floatLeaving = (on) => {
      if (was.current && !on) onAgain.current();
      was.current = on;
      setLeaving(on);
    };
    return () => {
      delete window.__magnetite.floatLeaving;
    };
  }, [float]);
  return leaving;
}
