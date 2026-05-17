"use client";

import { useState } from "react";

const COLOR_CLASSES = [
  "text-red-500",
  "text-orange-500",
  "text-yellow-400",
  "text-green-500",
  "text-cyan-400",
  "text-purple-500",
  "text-pink-500",
] as const;

const RAINBOW_CLASSES =
  "bg-[linear-gradient(90deg,#ef4444,#f97316,#eab308,#22c55e,#06b6d4,#a855f7,#ec4899,#ef4444)] bg-[length:200%_auto] bg-clip-text text-transparent animate-[rainbow_4s_linear_infinite]";

export default function Home() {
  const [toggled, setToggled] = useState(false);
  const [colorIndex, setColorIndex] = useState<number>(-1);
  const [count, setCount] = useState(0);

  const title = toggled ? "ボタンが押されました！" : "初コミット達成！";
  const titleClasses =
    colorIndex === -1 ? RAINBOW_CLASSES : COLOR_CLASSES[colorIndex];

  return (
    <div className="flex flex-1 flex-col items-center justify-between bg-black px-6 py-12">
      <main className="flex flex-1 flex-col items-center justify-center gap-12 text-center">
        <h1
          className={`text-5xl font-extrabold tracking-tight sm:text-7xl md:text-8xl ${titleClasses}`}
        >
          {title}
        </h1>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => setToggled((v) => !v)}
            className="rounded-full bg-white px-6 py-3 text-base font-medium text-black transition hover:bg-zinc-200"
          >
            文字を切り替え
          </button>
          <button
            type="button"
            onClick={() =>
              setColorIndex((i) => (i + 1) % COLOR_CLASSES.length)
            }
            className="rounded-full border border-white/60 px-6 py-3 text-base font-medium text-white transition hover:bg-white/10"
          >
            色を変える
          </button>
          <button
            type="button"
            onClick={() => setCount((c) => c + 1)}
            className="rounded-full bg-pink-500 px-6 py-3 text-base font-medium text-white transition hover:bg-pink-600"
          >
            カウントアップ ({count})
          </button>
        </div>
      </main>

      <footer className="text-xs text-zinc-500">2026 by Yoshiaki Nitta</footer>
    </div>
  );
}
