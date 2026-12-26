"use client";

import { useEffect, useId, useRef } from "react";

// Orthogonal traces with chamfered corners, like the routing on a PCB.
const traces = [
  ["M 1038 233 H 980 L 940 193 H 816 L 786 163 H 702", 702, 163],
  ["M 1038 252 H 946 L 902 208 H 796", 796, 208],
  ["M 1038 272 H 904 L 870 238 H 752 L 704 286 H 570", 570, 286],
  ["M 1038 291 H 952 L 906 337 H 804 L 756 385 H 660", 660, 385],
  ["M 1038 312 H 989 L 929 372 H 877", 877, 372],
  ["M 1154 233 H 1210 L 1258 185 H 1392", 1392, 185],
  ["M 1154 252 H 1242 L 1284 210 H 1334", 1334, 210],
  ["M 1154 272 H 1294 L 1342 320 H 1412", 1412, 320],
  ["M 1154 291 H 1248 L 1298 341 H 1368", 1368, 341],
  ["M 1154 312 H 1208 L 1250 354 V 408 L 1282 440 H 1408", 1408, 440],
  ["M 1057 218 V 158 L 1014 115 H 900", 900, 115],
  ["M 1077 218 V 140 L 1050 113 V 65", 1050, 65],
  ["M 1096 218 V 137 L 1138 95 H 1216", 1216, 95],
  ["M 1116 218 V 164 L 1172 108 H 1282 L 1320 70 H 1392", 1392, 70],
  ["M 1136 218 V 173 L 1172 137 H 1252", 1252, 137],
  ["M 1057 334 V 398 L 1014 441 H 955 L 907 489 H 826", 826, 489],
  ["M 1077 334 V 448 L 1031 494 V 557", 1031, 557],
  ["M 1096 334 V 473 L 1142 519 V 601 L 1170 629 H 1260", 1260, 629],
  ["M 1116 334 V 411 L 1166 461 H 1228", 1228, 461],
  ["M 1136 334 V 378 L 1170 412 H 1215", 1215, 412],
] as const;

export function CircuitBackground() {
  const id = useId();
  const svg = useRef<SVGSVGElement>(null);
  const hotspot = useRef<SVGCircleElement>(null);
  const glowLayer = useRef<SVGGElement>(null);
  const ripple = useRef<SVGGElement>(null);
  const ring = useRef<SVGCircleElement>(null);

  useEffect(() => {
    const surface = svg.current;
    const light = hotspot.current;
    const glow = glowLayer.current;
    const pulse = ripple.current;
    const wave = ring.current;
    if (!surface || !light || !glow || !pulse || !wave) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let animation: Animation | undefined;
    let pointer = { clientX: 0, clientY: 0 };

    function position({ clientX, clientY }: typeof pointer) {
      const matrix = surface?.getScreenCTM();
      return (
        matrix &&
        new DOMPoint(clientX, clientY).matrixTransform(matrix.inverse())
      );
    }

    function track(event: PointerEvent) {
      if (motion.matches || event.pointerType === "touch") return;
      pointer = event;
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        const point = position(pointer);
        if (!point || !light) return;
        light.setAttribute("cx", String(point.x));
        light.setAttribute("cy", String(point.y));
        light.setAttribute("opacity", "1");
        if (glow?.hasAttribute("display")) glow.removeAttribute("display");
      });
    }

    function clearLight() {
      window.cancelAnimationFrame(frame);
      frame = 0;
      light?.setAttribute("opacity", "0");
      glow?.setAttribute("display", "none");
    }

    function clearEffects() {
      clearLight();
      animation?.cancel();
    }

    function resetOnLeave(event: PointerEvent) {
      if (!event.relatedTarget) clearLight();
    }

    function sendPulse(event: PointerEvent) {
      if (
        motion.matches ||
        event.button !== 0 ||
        (event.target instanceof Element &&
          event.target.closest(
            "a,button,input,textarea,select,summary,label,[role='dialog'],[contenteditable='true']",
          ))
      ) {
        return;
      }
      const point = position(event);
      if (!point || !pulse || !wave) return;
      pulse.setAttribute("transform", `translate(${point.x} ${point.y})`);
      animation?.cancel();
      animation = wave.animate(
        [
          { transform: "scale(0.05)", opacity: 0.85 },
          { transform: "scale(1)", opacity: 0 },
        ],
        { duration: 700, easing: "cubic-bezier(0.2, 0.7, 0.3, 1)" },
      );
    }

    window.addEventListener("pointermove", track, { passive: true });
    window.addEventListener("pointerout", resetOnLeave, { passive: true });
    window.addEventListener("pointerdown", sendPulse, { passive: true });
    window.addEventListener("blur", clearEffects);
    motion.addEventListener("change", clearEffects);
    return () => {
      window.removeEventListener("pointermove", track);
      window.removeEventListener("pointerout", resetOnLeave);
      window.removeEventListener("pointerdown", sendPulse);
      window.removeEventListener("blur", clearEffects);
      motion.removeEventListener("change", clearEffects);
      clearEffects();
    };
  }, []);

  return (
    <svg
      ref={svg}
      aria-hidden="true"
      focusable="false"
      className="pointer-events-none fixed inset-0 -z-10 h-full w-full overflow-hidden text-accent"
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMaxYMid slice"
      data-circuit-background=""
    >
      <defs>
        <pattern
          id={`${id}-grid`}
          width="36"
          height="36"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M 0 36 V 0 H 36"
            fill="none"
            stroke="currentColor"
            strokeWidth=".6"
            opacity=".4"
          />
          <circle r="1.4" fill="currentColor" opacity=".65" />
        </pattern>
        <radialGradient id={`${id}-light`}>
          <stop stopColor="white" />
          <stop offset="1" stopColor="white" stopOpacity="0" />
        </radialGradient>
        <mask
          id={`${id}-spot`}
          maskUnits="userSpaceOnUse"
          x="0"
          y="0"
          width="1440"
          height="900"
        >
          <circle
            ref={hotspot}
            r="200"
            opacity="0"
            fill={`url(#${id}-light)`}
            data-circuit-hotspot=""
          />
        </mask>
        <g
          id={`${id}-board`}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinejoin="round"
          strokeLinecap="round"
        >
          {traces.map(([path, x, y]) => (
            <g key={path}>
              <path d={path} />
              <circle cx={x} cy={y} r="4" />
            </g>
          ))}
          <rect x="1038" y="218" width="116" height="116" rx="10" />
          <rect x="1050" y="230" width="92" height="92" rx="5" />
          <path
            d="M1080 266 1070 276 1080 286 M1112 266 1122 276 1112 286 M1101 260 1091 292"
            strokeWidth="2"
          />
          <path d="M22 660 H172 L226 606 H396 M116 732 H264 L305 691 H474 M500 846 V783 L552 731 H698 L760 669 H882 M1406 772 H1274 L1204 702 H1130" />
          <circle cx="396" cy="606" r="4" />
          <circle cx="474" cy="691" r="4" />
          <circle cx="882" cy="669" r="4" />
          <circle cx="1130" cy="702" r="4" />
        </g>
      </defs>
      <rect
        width="1440"
        height="900"
        fill={`url(#${id}-grid)`}
        className="opacity-[0.13] dark:opacity-[0.19]"
      />
      <use
        href={`#${id}-board`}
        className="opacity-[0.16] sm:opacity-[0.24] dark:opacity-[0.22] sm:dark:opacity-[0.32]"
      />
      <g ref={glowLayer} display="none" mask={`url(#${id}-spot)`} opacity=".62">
        <rect width="1440" height="900" fill={`url(#${id}-grid)`} />
        <use href={`#${id}-board`} />
      </g>
      <g ref={ripple}>
        <circle
          ref={ring}
          r="138"
          opacity="0"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          vectorEffect="non-scaling-stroke"
          data-circuit-pulse=""
        />
      </g>
    </svg>
  );
}
