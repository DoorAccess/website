"use client";

import { useEffect, useRef, useState } from "react";
import { Screen } from "./Screens";

type Props = {
  /** Index of the screen to show. */
  screen: number;
  /** Total screens; when set, every screen is mounted and cross-fades (sticky phone). */
  total?: number;
  /** Whether the shown screen should play its animation. */
  active?: boolean;
  /** Follow the pointer and fit to the window height (desktop sticky phone). */
  interactive?: boolean;
  glow?: string;
};

function StatusBar() {
  return (
    <div className="sbar">
      <span>9:41</span>
      <svg width="52" height="13" viewBox="0 0 52 13" aria-hidden="true">
        <g fill="currentColor">
          <rect x="0" y="9" width="3" height="4" rx="1" /><rect x="5" y="6" width="3" height="7" rx="1" />
          <rect x="10" y="3" width="3" height="10" rx="1" /><rect x="15" y="1" width="3" height="12" rx="1" />
        </g>
        <rect x="26.5" y=".5" width="22" height="12" rx="3.5" fill="none" stroke="currentColor" opacity=".4" />
        <rect x="28" y="2" width="17" height="9" rx="2" fill="currentColor" />
      </svg>
    </div>
  );
}

export default function Phone({ screen, total, active = true, interactive = false, glow }: Props) {
  const wrap = useRef<HTMLDivElement>(null);
  const [fit, setFit] = useState<number | null>(null);

  // Fit the phone to the window height so it never gets cut off.
  useEffect(() => {
    if (!interactive) return;
    const onResize = () => {
      const s = Math.min(0.9, (window.innerHeight - 72 - 64) / 740);
      setFit(Math.max(0.55, Number(s.toFixed(3))));
    };
    onResize();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [interactive]);

  // Gentle 3D tilt that follows the pointer.
  useEffect(() => {
    if (!interactive) return;
    const el = wrap.current;
    if (!el) return;
    const fine = window.matchMedia("(pointer: fine)").matches;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || calm) return;
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        const dx = (e.clientX - (r.left + r.width / 2)) / window.innerWidth;
        const dy = (e.clientY - (r.top + r.height / 2)) / window.innerHeight;
        el.style.setProperty("--ry", `${(-12 + dx * 16).toFixed(2)}deg`);
        el.style.setProperty("--rx", `${(5 - dy * 8).toFixed(2)}deg`);
        el.style.setProperty("--gx", `${(50 + dx * 60).toFixed(1)}%`);
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
    };
  }, [interactive]);

  const indices = total ? Array.from({ length: total }, (_, i) => i) : [screen];

  return (
    <div
      ref={wrap}
      className={`device ${interactive ? "device-lg" : "device-sm"}`}
      style={fit ? ({ "--fit": fit } as React.CSSProperties) : undefined}
    >
      <div className="device-glow" style={glow ? { background: `radial-gradient(circle, ${glow} 0%, transparent 65%)` } : undefined} />
      <div className="phone3d">
        <div className="phone-depth" />
        <div className="phone-frame">
          <span className="key k-action" />
          <span className="key k-vol1" />
          <span className="key k-vol2" />
          <span className="key k-power" />
          <div className="phone-screen">
            <div className="island" />
            <StatusBar />
            {indices.map((i) => (
              <div key={i} className={`scr scr-${i}${i === screen ? " shown" : ""}${i === screen && active ? " play" : ""}`}>
                <Screen index={i} active={i === screen && active} />
              </div>
            ))}
            <div className="glare" />
            <div className="home-ind" />
          </div>
        </div>
      </div>
      <div className="device-floor" />
    </div>
  );
}
