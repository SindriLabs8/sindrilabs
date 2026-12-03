"use client";
import React, { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

type EncryptedTextProps = {
  text: string;
  className?: string;
  /**
   * Time in milliseconds between revealing each subsequent real character.
   * Lower is faster. Defaults to 50ms per character.
   */
  revealDelayMs?: number;
  /** Optional custom character set to use for the gibberish effect. */
  charset?: string;
  /**
   * Time in milliseconds between gibberish flips for unrevealed characters.
   * Lower is more jittery. Defaults to 50ms.
   */
  flipDelayMs?: number;
  /** Wait until the intro loader has fully exited before starting. */
  waitForIntro?: boolean;
  /** CSS class for styling the encrypted/scrambled characters */
  encryptedClassName?: string;
  /** CSS class for styling the revealed characters */
  revealedClassName?: string;
};

const DEFAULT_CHARSET =
  "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+-={}[];:,.<>/?";

let activePathname: string | null = null;
let activePathStartAt: number | null = null;

function getSynchronizedStartAt(pathname: string): number {
  if (activePathname === pathname && activePathStartAt !== null) {
    return activePathStartAt;
  }

  const loaderStartAt = Number(document.body.dataset.introStartedAt);
  const useLoaderStart =
    activePathname === null &&
    document.body.dataset.introComplete === "true" &&
    Number.isFinite(loaderStartAt);
  const startAt = useLoaderStart ? loaderStartAt : performance.now();
  activePathname = pathname;
  activePathStartAt = startAt;

  return startAt;
}

function generateRandomCharacter(charset: string): string {
  const index = Math.floor(Math.random() * charset.length);
  return charset.charAt(index);
}

function generateGibberishPreservingSpaces(
  original: string,
  charset: string,
): string {
  if (!original) return "";
  let result = "";
  for (let i = 0; i < original.length; i += 1) {
    const ch = original[i];
    result += ch === " " ? " " : generateRandomCharacter(charset);
  }
  return result;
}

export const EncryptedText: React.FC<EncryptedTextProps> = ({
  text,
  className,
  revealDelayMs = 50,
  charset = DEFAULT_CHARSET,
  flipDelayMs = 50,
  waitForIntro = false,
  encryptedClassName,
  revealedClassName,
}) => {
  const reducedMotion = useReducedMotion();
  const pathname = usePathname();

  const [revealCount, setRevealCount] = useState<number>(text.length);
  const [startAt, setStartAt] = useState<number | null>(null);
  const [, setScrambleVersion] = useState(0);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastFlipTimeRef = useRef<number>(0);
  const scrambleCharsRef = useRef<string[]>(
    text ? generateGibberishPreservingSpaces(text, charset).split("") : [],
  );

  useEffect(() => {
    if (reducedMotion) {
      setRevealCount(text.length);
      return;
    }

    scrambleCharsRef.current = generateGibberishPreservingSpaces(
      text,
      charset,
    ).split("");
    setRevealCount(0);

    const startAnimation = (startedAt: number) => {
      lastFlipTimeRef.current = startedAt;
      setStartAt(startedAt);
    };

    if (!waitForIntro) {
      startAnimation(getSynchronizedStartAt(pathname));
      return;
    }

    const startFromLoaderExit = () => {
      startAnimation(getSynchronizedStartAt(pathname));
    };
    if (document.body.dataset.introComplete === "true") {
      startAnimation(getSynchronizedStartAt(pathname));
      return;
    }

    window.addEventListener("intro-loader-complete", startFromLoaderExit);
    return () =>
      window.removeEventListener(
        "intro-loader-complete",
        startFromLoaderExit,
      );
  }, [waitForIntro, text, charset, reducedMotion, pathname]);

  useEffect(() => {
    if (startAt === null) return;

    if (reducedMotion) {
      setRevealCount(text.length);
      return;
    }

    let isCancelled = false;
    let lastRenderedRevealCount = -1;

    const update = () => {
      if (isCancelled) return;

      const now = performance.now();
      const elapsedMs = now - startAt;
      const totalLength = text.length;
      const currentRevealCount = Math.min(
        totalLength,
        Math.floor(elapsedMs / Math.max(1, revealDelayMs)),
      );

      if (currentRevealCount !== lastRenderedRevealCount) {
        setRevealCount(currentRevealCount);
        lastRenderedRevealCount = currentRevealCount;
      }

      if (currentRevealCount >= totalLength) {
        return;
      }

      // Re-randomize unrevealed scramble characters on an interval
      const timeSinceLastFlip = now - lastFlipTimeRef.current;
      if (timeSinceLastFlip >= Math.max(0, flipDelayMs)) {
        for (let index = 0; index < totalLength; index += 1) {
          if (index >= currentRevealCount) {
            if (text[index] !== " ") {
              scrambleCharsRef.current[index] =
                generateRandomCharacter(charset);
            } else {
              scrambleCharsRef.current[index] = " ";
            }
          }
        }
        lastFlipTimeRef.current = now;
        setScrambleVersion((version) => version + 1);
      }

      const nextRevealAt =
        startAt + (currentRevealCount + 1) * Math.max(1, revealDelayMs);
      const nextFlipAt =
        lastFlipTimeRef.current + Math.max(16, flipDelayMs);
      timerRef.current = setTimeout(
        update,
        Math.max(0, Math.min(nextRevealAt, nextFlipAt) - performance.now()),
      );
    };

    update();

    return () => {
      isCancelled = true;
      if (timerRef.current !== null) {
        clearTimeout(timerRef.current);
      }
    };
  }, [
    startAt,
    reducedMotion,
    text,
    revealDelayMs,
    charset,
    flipDelayMs,
  ]);

  if (!text) return null;

  return (
    <motion.span
      className={cn(className)}
      aria-label={text}
      role="text"
    >
      {text.split("").map((char, index) => {
        const isRevealed = index < revealCount;
        const displayChar = isRevealed
          ? char
          : char === " "
            ? " "
            : (scrambleCharsRef.current[index] ??
              generateRandomCharacter(charset));

        return (
          <span
            key={index}
            className={cn(isRevealed ? revealedClassName : encryptedClassName)}
          >
            {displayChar}
          </span>
        );
      })}
    </motion.span>
  );
};
