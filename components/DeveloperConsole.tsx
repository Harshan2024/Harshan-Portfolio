"use client";

import { FormEvent, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Terminal } from "lucide-react";
import { terminalResponses } from "@/data/advancedFeatures";

type Entry = {
  command: string;
  response: string;
};

const suggestions = Object.keys(terminalResponses);

export function DeveloperConsole() {
  const [command, setCommand] = useState("");
  const [history, setHistory] = useState<Entry[]>([
    {
      command: "boot",
      response: "AI console ready. Type a command or tap a suggestion."
    }
  ]);

  const normalizedCommand = useMemo(() => command.trim().toLowerCase(), [command]);

  function runCommand(nextCommand: string) {
    const key = nextCommand.trim().toLowerCase();
    if (!key) return;

    setHistory((items) => [
      ...items.slice(-5),
      {
        command: key,
        response: terminalResponses[key] ?? `Unknown command: ${key}. Try ${suggestions.slice(0, 4).join(", ")}.`
      }
    ]);
    setCommand("");
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    runCommand(command);
  }

  return (
    <div className="glass overflow-hidden rounded-3xl">
      <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
        <div className="flex items-center gap-3">
          <span className="grid size-10 place-items-center rounded-full bg-cyanGlow/10 text-cyanGlow">
            <Terminal size={19} aria-hidden="true" />
          </span>
          <div>
            <p className="font-heading font-semibold text-white">Developer Console</p>
            <p className="text-xs text-mutedText">Interactive portfolio command line</p>
          </div>
        </div>
        <div className="hidden gap-2 sm:flex">
          <span className="size-3 rounded-full bg-red-400/80" />
          <span className="size-3 rounded-full bg-yellow-300/80" />
          <span className="size-3 rounded-full bg-cyanGlow/80" />
        </div>
      </div>

      <div className="min-h-80 space-y-4 p-5 font-mono text-sm">
        {history.map((entry, index) => (
          <motion.div
            key={`${entry.command}-${index}`}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22 }}
          >
            <p className="text-cyanGlow">harshan@portfolio:~$ {entry.command}</p>
            <p className="mt-2 leading-7 text-zinc-300">{entry.response}</p>
          </motion.div>
        ))}
      </div>

      <div className="border-t border-white/10 p-5">
        <div className="mb-4 flex flex-wrap gap-2">
          {suggestions.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => runCommand(item)}
              className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-zinc-300 transition hover:border-cyanGlow/40 hover:text-cyanGlow"
            >
              {item}
            </button>
          ))}
        </div>
        <form onSubmit={onSubmit} className="flex flex-col gap-3 sm:flex-row">
          <label className="sr-only" htmlFor="developer-command">
            Developer console command
          </label>
          <div className="flex min-h-12 flex-1 items-center rounded-2xl border border-white/10 bg-background/60 px-4 text-zinc-200 focus-within:border-cyanGlow/50">
            <span className="mr-2 text-cyanGlow">$</span>
            <input
              id="developer-command"
              value={command}
              onChange={(event) => setCommand(event.target.value)}
              placeholder="Type about, skills, projects..."
              className="w-full bg-transparent outline-none placeholder:text-zinc-500"
            />
            <span className="typing-caret" />
          </div>
          <button
            type="submit"
            disabled={!normalizedCommand}
            className="rounded-2xl bg-cyanGlow px-5 py-3 font-semibold text-background transition hover:scale-[1.02] hover:shadow-glow disabled:cursor-not-allowed disabled:opacity-50"
          >
            Run
          </button>
        </form>
      </div>
    </div>
  );
}
