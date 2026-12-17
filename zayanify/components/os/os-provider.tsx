"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useReducer,
  useRef,
  useState,
  type ReactNode,
} from "react";
import type { AppId } from "./data";

type WindowState = { id: AppId; minimized: boolean };

type State = {
  windows: WindowState[];
  stack: AppId[];
};

type Action =
  | { type: "open"; id: AppId }
  | { type: "close"; id: AppId }
  | { type: "minimize"; id: AppId }
  | { type: "focus"; id: AppId }
  | { type: "reset" };

const initialState: State = { windows: [], stack: [] };

function toFront(stack: AppId[], id: AppId) {
  return [...stack.filter((item) => item !== id), id];
}

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "open": {
      const exists = state.windows.some((w) => w.id === action.id);
      return {
        windows: exists
          ? state.windows.map((w) => (w.id === action.id ? { ...w, minimized: false } : w))
          : [...state.windows, { id: action.id, minimized: false }],
        stack: toFront(state.stack, action.id),
      };
    }
    case "close":
      return {
        windows: state.windows.filter((w) => w.id !== action.id),
        stack: state.stack.filter((id) => id !== action.id),
      };
    case "minimize":
      return {
        windows: state.windows.map((w) => (w.id === action.id ? { ...w, minimized: true } : w)),
        stack: [action.id, ...state.stack.filter((id) => id !== action.id)],
      };
    case "focus":
      if (state.stack[state.stack.length - 1] === action.id) return state;
      return { ...state, stack: toFront(state.stack, action.id) };
    case "reset":
      return initialState;
  }
}

type OSContextValue = {
  windows: WindowState[];
  focusedId: AppId | null;
  zIndexOf: (id: AppId) => number;
  openApp: (id: AppId) => void;
  closeApp: (id: AppId) => void;
  minimizeApp: (id: AppId) => void;
  focusApp: (id: AppId) => void;
  toggleFromTaskbar: (id: AppId) => void;
  resetDesktop: () => void;
  soundOn: boolean;
  toggleSound: () => void;
  scanlinesOn: boolean;
  toggleScanlines: () => void;
  playClick: (tone?: "click" | "open" | "close") => void;
};

const OSContext = createContext<OSContextValue | null>(null);

const tones = {
  click: { freq: 1400, duration: 0.03, gain: 0.04 },
  open: { freq: 880, duration: 0.08, gain: 0.05 },
  close: { freq: 520, duration: 0.07, gain: 0.05 },
};

export function OSProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  const [soundOn, setSoundOn] = useState(false);
  const [scanlinesOn, setScanlinesOn] = useState(true);
  const audioRef = useRef<AudioContext | null>(null);
  const soundRef = useRef(false);

  const playTone = useCallback((tone: keyof typeof tones) => {
    if (typeof window === "undefined") return;
    try {
      const AudioCtor =
        window.AudioContext ??
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtor) return;
      audioRef.current ??= new AudioCtor();
      const ctx = audioRef.current;
      if (ctx.state === "suspended") void ctx.resume();
      const { freq, duration, gain } = tones[tone];
      const osc = ctx.createOscillator();
      const amp = ctx.createGain();
      osc.type = "square";
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      if (tone === "open") osc.frequency.exponentialRampToValueAtTime(freq * 1.5, ctx.currentTime + duration);
      if (tone === "close") osc.frequency.exponentialRampToValueAtTime(freq * 0.6, ctx.currentTime + duration);
      amp.gain.setValueAtTime(gain, ctx.currentTime);
      amp.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);
      osc.connect(amp).connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + duration + 0.01);
    } catch {
      // Audio is a nicety; never let it break the UI.
    }
  }, []);

  const playClick = useCallback(
    (tone: keyof typeof tones = "click") => {
      if (soundRef.current) playTone(tone);
    },
    [playTone],
  );

  const openApp = useCallback(
    (id: AppId) => {
      playClick("open");
      dispatch({ type: "open", id });
    },
    [playClick],
  );

  const closeApp = useCallback(
    (id: AppId) => {
      playClick("close");
      dispatch({ type: "close", id });
    },
    [playClick],
  );

  const minimizeApp = useCallback(
    (id: AppId) => {
      playClick("close");
      dispatch({ type: "minimize", id });
    },
    [playClick],
  );

  const focusApp = useCallback((id: AppId) => dispatch({ type: "focus", id }), []);

  const visibleStack = state.stack.filter(
    (id) => !state.windows.find((w) => w.id === id)?.minimized,
  );
  const focusedId = visibleStack[visibleStack.length - 1] ?? null;

  const toggleFromTaskbar = useCallback(
    (id: AppId) => {
      const win = state.windows.find((w) => w.id === id);
      if (win && !win.minimized && focusedId === id) {
        minimizeApp(id);
      } else {
        openApp(id);
      }
    },
    [state.windows, focusedId, minimizeApp, openApp],
  );

  const zIndexOf = useCallback(
    (id: AppId) => 10 + Math.max(0, state.stack.indexOf(id)),
    [state.stack],
  );

  const toggleSound = useCallback(() => {
    setSoundOn((prev) => {
      const next = !prev;
      soundRef.current = next;
      if (next) playTone("open");
      return next;
    });
  }, [playTone]);

  const toggleScanlines = useCallback(() => {
    playClick();
    setScanlinesOn((prev) => !prev);
  }, [playClick]);

  const resetDesktop = useCallback(() => dispatch({ type: "reset" }), []);

  const value = useMemo<OSContextValue>(
    () => ({
      windows: state.windows,
      focusedId,
      zIndexOf,
      openApp,
      closeApp,
      minimizeApp,
      focusApp,
      toggleFromTaskbar,
      resetDesktop,
      soundOn,
      toggleSound,
      scanlinesOn,
      toggleScanlines,
      playClick,
    }),
    [
      state.windows,
      focusedId,
      zIndexOf,
      openApp,
      closeApp,
      minimizeApp,
      focusApp,
      toggleFromTaskbar,
      resetDesktop,
      soundOn,
      toggleSound,
      scanlinesOn,
      toggleScanlines,
      playClick,
    ],
  );

  return <OSContext.Provider value={value}>{children}</OSContext.Provider>;
}

export function useOS() {
  const ctx = useContext(OSContext);
  if (!ctx) throw new Error("useOS must be used inside <OSProvider>");
  return ctx;
}
