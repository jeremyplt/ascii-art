"use client";
import { useState, useMemo } from "react";

const FONT: Record<string, string[]> = {
  A: ["  █  ", " █ █ ", "█████", "█   █", "█   █"],
  B: ["████ ", "█   █", "████ ", "█   █", "████ "],
  C: [" ████", "█    ", "█    ", "█    ", " ████"],
  D: ["████ ", "█   █", "█   █", "█   █", "████ "],
  E: ["█████", "█    ", "████ ", "█    ", "█████"],
  F: ["█████", "█    ", "████ ", "█    ", "█    "],
  G: [" ████", "█    ", "█  ██", "█   █", " ████"],
  H: ["█   █", "█   █", "█████", "█   █", "█   █"],
  I: ["█████", "  █  ", "  █  ", "  █  ", "█████"],
  J: ["█████", "   █ ", "   █ ", "█  █ ", " ██  "],
  K: ["█   █", "█  █ ", "███  ", "█  █ ", "█   █"],
  L: ["█    ", "█    ", "█    ", "█    ", "█████"],
  M: ["█   █", "██ ██", "█ █ █", "█   █", "█   █"],
  N: ["█   █", "██  █", "█ █ █", "█  ██", "█   █"],
  O: [" ███ ", "█   █", "█   █", "█   █", " ███ "],
  P: ["████ ", "█   █", "████ ", "█    ", "█    "],
  Q: [" ███ ", "█   █", "█ █ █", "█  █ ", " ██ █"],
  R: ["████ ", "█   █", "████ ", "█  █ ", "█   █"],
  S: [" ████", "█    ", " ███ ", "    █", "████ "],
  T: ["█████", "  █  ", "  █  ", "  █  ", "  █  "],
  U: ["█   █", "█   █", "█   █", "█   █", " ███ "],
  V: ["█   █", "█   █", " █ █ ", " █ █ ", "  █  "],
  W: ["█   █", "█   █", "█ █ █", "██ ██", "█   █"],
  X: ["█   █", " █ █ ", "  █  ", " █ █ ", "█   █"],
  Y: ["█   █", " █ █ ", "  █  ", "  █  ", "  █  "],
  Z: ["█████", "   █ ", "  █  ", " █   ", "█████"],
  " ": ["     ", "     ", "     ", "     ", "     "],
  "0": [" ███ ", "█  ██", "█ █ █", "██  █", " ███ "],
  "1": [" █   ", "██   ", " █   ", " █   ", "█████"],
  "!": ["  █  ", "  █  ", "  █  ", "     ", "  █  "],
};

export default function Home() {
  const [text, setText] = useState("HELLO");

  const art = useMemo(() => {
    const chars = text.toUpperCase().split("");
    const lines: string[] = [];
    for (let row = 0; row < 5; row++) {
      lines.push(chars.map((c) => (FONT[c] || FONT[" "])[row]).join(" "));
    }
    return lines.join("\n");
  }, [text]);

  return (
    <main className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">🎨 ASCII Art Generator</h1>

      <input
        value={text}
        onChange={(e) => setText(e.target.value.slice(0, 20))}
        placeholder="Type something..."
        className="w-full bg-gray-900 border border-gray-700 rounded-xl px-4 py-3 text-lg mb-6"
      />

      <div className="bg-gray-900 rounded-xl p-6 border border-gray-800 mb-4">
        <pre className="text-sm font-mono text-green-400 overflow-x-auto">{art}</pre>
      </div>

      <button onClick={() => { navigator.clipboard.writeText(art); alert("Copied!"); }} className="bg-blue-600 hover:bg-blue-500 px-6 py-2 rounded-lg text-sm">📋 Copy</button>
    </main>
  );
}
