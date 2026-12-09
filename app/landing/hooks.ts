"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";

/**
 * State for the landing page's small motions: the word carousels, the
 * "How it works" phone, the time-zone tabs and the FAQ.
 *
 * Each hook returns a flat `v` object whose keys match the names the design
 * board used, so the section markup stays a straight port of the board.
 */

const REDUCED = "(prefers-reduced-motion: reduce)";

function subscribeReduced(cb: () => void) {
  const mq = window.matchMedia(REDUCED);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

/** True when the visitor asked for less motion. Server render assumes motion is fine. */
export function useReducedMotion(): boolean {
  return useSyncExternalStore(
    subscribeReduced,
    () => window.matchMedia(REDUCED).matches,
    () => false,
  );
}

/** Calls `step` every `ms` while `running`, skipping ticks while the tab is hidden. */
function useTicker(step: () => void, ms: number, running: boolean) {
  const saved = useRef(step);
  useEffect(() => {
    saved.current = step;
  });
  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      if (!document.hidden) saved.current();
    }, ms);
    return () => clearInterval(id);
  }, [ms, running]);
}

type Vals = Record<string, string | number | (() => void)>;

/**
 * The ported markup reads values by name (v.wo0, v.hw2, ...), each going
 * into a style value, aria attribute or click handler. Exposing them as
 * `never` lets each one slot into whichever prop the markup uses, while
 * the builders above stay strictly typed.
 */
export type BoardVals = Record<string, never>;

/**
 * A vertical list that cycles one item at a time, with a frosted pill
 * sized to the highlighted word (hero: what you can send; protection: how
 * you can pay). `key` is "w" for the hero and "p" for the payment list.
 */
export function useSlider(count: number, start: number, key: "w" | "p", withPause: boolean) {
  const reduced = useReducedMotion();
  const [i, setI] = useState(start);
  const [paused, setPaused] = useState(false);
  const [pillWidth, setPillWidth] = useState<number | null>(null);
  const listRef = useRef<HTMLUListElement>(null);

  useTicker(() => setI((x) => (x + 1) % count), 2200, !reduced && !paused);

  // The pill hugs the active word, so measure it once fonts have loaded.
  const measure = useCallback(() => {
    const span = listRef.current?.children[i]?.querySelector("span");
    if (span) setPillWidth(Math.round(span.getBoundingClientRect().width + 40));
  }, [i]);
  useLayoutEffect(measure, [measure]);
  useEffect(() => {
    document.fonts?.ready.then(measure).catch(() => {});
  }, [measure]);

  const v: Vals = {};
  for (let k = 0; k < count; k++) {
    const d = Math.abs(k - i);
    v[key + "o" + k] = d === 0 ? 1 : d === 1 ? 0.75 : 0.35;
    v[key + "f" + k] = d >= 2 ? "blur(3px)" : "none";
  }
  const y = `${(2 - i) * 52}px`;
  const w = pillWidth ?? 160;
  if (key === "w") {
    v.wY = y;
    v.pillW = w;
  } else {
    v.payY = y;
    v.ppw = w;
  }
  if (withPause) {
    v.togglePause = () => setPaused((p) => !p);
    v.pzPO = paused ? "0" : "1";
    v.pzYO = paused ? "1" : "0";
    v.pzLabel = paused ? "Play the list" : "Pause the list";
  }
  return { v: v as BoardVals, listRef };
}

/** The four-step phone in "How it works": advances every 3.6s, any step can be picked. */
export function useHowItWorks() {
  const reduced = useReducedMotion();
  const [hw, setHw] = useState(0);
  const [paused, setPaused] = useState(false);
  useTicker(() => setHw((x) => (x + 1) % 4), 3600, !reduced && !paused);

  const v: Vals = {};
  for (let k = 0; k < 4; k++) {
    const on = hw === k;
    v["hs" + k] = on ? "on" : "";
    v["hO" + k] = on ? "1" : "0";
    v["hV" + k] = on ? "visible" : "hidden";
    v["hY" + k] = on ? "0px" : "8px";
    v["hH" + k] = on ? "false" : "true";
    v["fa" + k] = on ? "act" : "";
    v["hw" + k] = () => setHw(k);
  }
  v.waO = hw === 2 ? "1" : "0";
  v.waY = hw === 2 ? "0px" : "-8px";
  v.hwToggle = () => setPaused((p) => !p);
  v.hwPO = paused ? "0" : "1";
  v.hwYO = paused ? "1" : "0";
  v.hwLabel = paused ? "Play the steps" : "Pause the steps";
  return v as BoardVals;
}

/** Time-zone section: one description visible at a time. */
export function useTabs(count: number) {
  const [tab, setTab] = useState(0);
  const v: Vals = {};
  for (let k = 0; k < count; k++) {
    const on = tab === k;
    v["tabC" + k] = on ? "#111111" : "#B9BCC4";
    v["tabO" + k] = on ? "1" : "0";
    v["tabV" + k] = on ? "visible" : "hidden";
    v["tab" + k] = () => setTab(k);
  }
  return v as BoardVals;
}

/** FAQ: the first answer starts open; opening one closes the others. */
export function useAccordion(count: number) {
  const [open, setOpen] = useState(0);
  const v: Vals = {};
  for (let k = 0; k < count; k++) {
    const on = open === k;
    v["fqH" + k] = on ? "1fr" : "0fr";
    v["fqR" + k] = on ? "45deg" : "0deg";
    v["fqE" + k] = on ? "true" : "false";
    v["fq" + k] = () => setOpen((o) => (o === k ? -1 : k));
  }
  return v as BoardVals;
}
