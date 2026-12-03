"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const ease = [0.22, 1, 0.36, 1] as const;

export default function IntroLoader() {
  const [visible, setVisible] = useState(true);
  const reducedMotion = useReducedMotion();
  const timer = useRef<number | null>(null);

  const handleExitComplete = () => {
    document.body.dataset.introStartedAt = performance.now().toString();
    document.body.dataset.introComplete = "true";
    window.dispatchEvent(new Event("intro-loader-complete"));
  };

  useEffect(() => {
    timer.current = window.setTimeout(
      () => setVisible(false),
      reducedMotion ? 360 : 4000,
    );
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, [reducedMotion]);

  return (
    <AnimatePresence onExitComplete={handleExitComplete}>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[999999999] overflow-hidden bg-ink text-paper isolate animate-[wordmark-loader-failsafe_0.2s_cubic-bezier(0.22,1,0.36,1)_4.35s_forwards] motion-reduce:animate-[wordmark-loader-failsafe_0.01s_linear_0.12s_forwards] after:content-[''] after:pointer-events-none after:absolute after:inset-0 after:bg-[radial-gradient(ellipse_at_50%_48%,rgba(77,127,168,0.06),transparent_46%)]"
          role="status"
          aria-live="polite"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            y: -8,
            transition: { duration: reducedMotion ? 0.03 : 0.28, ease },
          }}
        >
          <div className="relative z-1 min-h-full grid content-center justify-items-center text-center">
            <div className="overflow-hidden px-[10px]">
              <motion.h1
                className="m-0 text-[clamp(50px,7.3vw,122px)] max-[620px]:text-[14vw] font-semibold tracking-[-0.085em] leading-[0.88] whitespace-nowrap"
                initial={{ y: "105%" }}
                animate={{ y: "0%" }}
                transition={{ delay: 0.16, duration: 0.62, ease }}
              >
                Sindri Labs
                <span className="inline-block w-px h-[0.78em] ml-[11px] align-[-0.08em] bg-gold animate-[loader-caret_0.7s_step-end_infinite] motion-reduce:animate-none" />
              </motion.h1>
            </div>
            <motion.p
              className="mt-[25px] mb-0 text-muted font-mono text-[9px] tracking-[0.08em] uppercase"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.44, duration: 0.3 }}
            >
              Opening the archive
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
