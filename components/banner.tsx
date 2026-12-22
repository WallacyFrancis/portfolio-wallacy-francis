"use client";

import { useEffect, useState } from "react";
import { Pattern } from "@/components/ui";
import { PROFILE, SITE } from "@/content/site";
import { TOKEN_CLASSES, tokenize } from "@/lib/terminal";

const TYPE_DELAY = 55;
const ERASE_DELAY = 22;
const HOLD_DELAY = 2600;

export function Banner({ year }: { year: number }) {
  const commands = PROFILE.terminal;
  const [text, setText] = useState(commands[0]);
  const [typing, setTyping] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (commands.length < 2) return;
    let stopped = false;
    let timer: ReturnType<typeof setTimeout>;
    const sleep = (ms: number) => new Promise<void>(resolve => (timer = setTimeout(resolve, ms)));

    (async () => {
      let index = 0;
      while (!stopped) {
        await sleep(HOLD_DELAY);
        const current = commands[index];
        index = (index + 1) % commands.length;
        const next = commands[index];
        setTyping(true);
        for (let length = current.length - 1; length >= 0 && !stopped; length--) {
          setText(current.slice(0, length));
          await sleep(ERASE_DELAY);
        }
        await sleep(350);
        for (let length = 1; length <= next.length && !stopped; length++) {
          setText(next.slice(0, length));
          await sleep(TYPE_DELAY + Math.random() * 60);
        }
        setTyping(false);
      }
    })();

    return () => {
      stopped = true;
      clearTimeout(timer);
    };
  }, [commands]);

  return (
    <Pattern className="h-36 flex-col justify-between px-4 py-3 font-mono">
      <div className="relative z-1 flex w-full items-center justify-between text-xs text-muted-foreground">
        <span>{SITE.domain}</span>
        <span>v{year}</span>
      </div>
      <p className="relative z-1 text-xl md:text-3xl">
        <span className="sr-only">{commands.map(command => `${PROFILE.shellPath} $ ${command}`).join(". ")}</span>
        <span aria-hidden="true">
          <span className="text-brand">{PROFILE.shellPath}</span> <span className="text-muted-foreground">$</span>{" "}
          {tokenize(text).map((token, index) => (
            <span key={index} className={TOKEN_CLASSES[token.kind]}>
              {token.text}
            </span>
          ))}
          <span
            data-typing={typing}
            className="ml-1 inline-block h-[0.9em] w-[0.55ch] translate-y-[0.1em] animate-blink bg-brand-fill data-[typing=true]:animate-none motion-reduce:animate-none"
          />
        </span>
      </p>
    </Pattern>
  );
}
