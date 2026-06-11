"use client";

import { useState } from "react";

const PARENT_AVATAR =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuBkqq3zUGGhvYtIwu3UWyhb5BgPQIcyF6srkWJtq7cSJlxT9dw4kkWcyaY3DhhesiLfukhvrPYh72iIj881hF6UmNaUK5JX5BLmnSrUB6gLZ895lbHBgx8BZP1hHczlGWc0CNns3AbEVtil7I0TU0EuDic2Yt1C5-QrhOWf7pcAoEqgO2TBI5ZzhqQ0rpIUrMR8woHaFMUm2Z360-NTF8uK2YcgFseYF3QL-5Wi00NlBFy2Tq1iZt_FO7hvNt92iPTzjFYpTVhnjbW4";

const SUGGESTIONS = [
  '"Give me a script for the talk"',
  '"What apps are risky at 10?"',
  '"Set screen time limits together"',
];

export default function Nurture() {
  const [inputValue, setInputValue] = useState("");

  const applySuggestion = (text) => {
    setInputValue(text.replace(/"/g, ""));
  };

  return (
    <div className="bg-background text-on-surface font-body-md min-h-screen flex flex-col">
      <header className="bg-surface/80 backdrop-blur-md shadow-sm shadow-primary/5 docked full-width top-0 z-50 sticky">
        <div className="flex justify-between items-center w-full px-margin-mobile py-sm max-w-7xl mx-auto">
          <div className="flex items-center gap-sm">
            <div className="w-10 h-10 rounded-full border-2 border-surface-container-highest shadow-sm overflow-hidden bg-primary-container flex items-center justify-center">
              <img
                alt="Parent Profile"
                className="w-full h-full object-cover"
                src={PARENT_AVATAR}
              />
            </div>
            <span className="font-headline-md text-headline-md text-primary font-bold">
              Tarbee
            </span>
          </div>
          <button
            type="button"
            className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-surface-container-low transition-colors active:scale-95 duration-200 text-primary"
          >
            <span className="material-symbols-outlined">notifications</span>
          </button>
        </div>
      </header>

      <main className="flex-grow flex flex-col max-w-4xl mx-auto w-full px-margin-mobile pt-md pb-32">
        <div className="mb-lg flex flex-col gap-xs">
          <h1 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface">
            AI Guide
          </h1>
          <p className="text-on-surface-variant font-body-md">
            Nurturing advice for your digital parenting journey.
          </p>
        </div>

        <div className="flex flex-col gap-md">
          <div className="flex justify-end ml-12">
            <div className="bg-primary-container text-on-primary-container px-md py-sm rounded-3xl chat-bubble-user shadow-md max-w-full">
              <p className="font-body-md">
                How can I start a conversation about online safety with my
                10-year-old? I want it to be supportive, not a lecture.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-sm mr-12">
            <div className="w-8 h-8 rounded-full bg-secondary-container flex items-center justify-center text-on-secondary-container mt-1 shrink-0 shadow-sm">
              <span
                className="material-symbols-outlined text-[18px]"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                smart_toy
              </span>
            </div>
            <div className="bg-surface-container-lowest text-on-surface px-md py-sm rounded-3xl chat-bubble-ai shadow-sm border border-outline-variant/30">
              <p className="font-body-md mb-md">
                That&apos;s a wonderful approach! At 10, children value their
                growing independence. Instead of rules, try framing it as{" "}
                <strong>&quot;Digital Citizenship.&quot;</strong>
              </p>
              <p className="font-body-md mb-md">
                You might start with:{" "}
                <em>
                  &quot;I&apos;ve been learning about some cool new apps, and
                  I&apos;d love to know what your favorite things to do online
                  are right now. Maybe we can explore them together?&quot;
                </em>
              </p>
              <div className="bg-surface-container-low rounded-xl p-sm flex items-start gap-sm border border-outline-variant/20">
                <span className="material-symbols-outlined text-secondary">
                  lightbulb
                </span>
                <div className="text-on-surface-variant text-label-md font-label-md">
                  TIP: Focus on curiosity. Ask them what they would do if they saw
                  something that made them feel &quot;weird&quot; or
                  uncomfortable.
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-sm mt-md">
            {SUGGESTIONS.map((label) => (
              <button
                key={label}
                type="button"
                onClick={() => applySuggestion(label)}
                className="bg-surface-container-high text-on-surface-variant px-md py-base rounded-full font-label-md text-label-md border border-outline-variant/30 hover:bg-primary-container hover:text-on-primary-container hover:border-primary transition-all active:scale-95"
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </main>

      <div className="fixed bottom-[88px] left-0 w-full px-margin-mobile z-40 pb-4">
        <div className="max-w-4xl mx-auto">
          <div className="glass-panel rounded-3xl p-xs flex items-center gap-xs shadow-lg">
            <button
              type="button"
              className="w-12 h-12 flex items-center justify-center text-outline hover:text-primary transition-colors"
            >
              <span className="material-symbols-outlined">add_circle</span>
            </button>
            <input
              className="flex-grow bg-transparent border-none focus:ring-0 text-on-surface font-body-md py-sm px-base outline-none"
              placeholder="Ask Tarbee..."
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
            />
            <button
              type="button"
              className="w-12 h-12 flex items-center justify-center bg-primary text-on-primary rounded-2xl shadow-md active:scale-90 transition-transform"
            >
              <span
                className="material-symbols-outlined"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                send
              </span>
            </button>
          </div>
        </div>
      </div>

      <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 pb-4 pt-2 bg-surface dark:bg-on-background border-t border-outline-variant/30 shadow-[0_-4px_20px_rgba(0,74,198,0.08)] rounded-t-xl">
        <a
          className="flex flex-col items-center justify-center text-on-surface-variant px-4 py-1 hover:text-primary transition-all active:scale-90 duration-300 ease-out"
          href="/dashboard"
        >
          <span className="material-symbols-outlined">dashboard</span>
          <span className="font-label-md text-label-md">Dashboard</span>
        </a>
        <a
          className="flex flex-col items-center justify-center bg-primary-container text-on-primary-container rounded-full px-4 py-1 active:scale-90 duration-300 ease-out"
          href="/nurture"
        >
          <span
            className="material-symbols-outlined"
            style={{ fontVariationSettings: "'FILL' 1" }}
          >
            smart_toy
          </span>
          <span className="font-label-md text-label-md">AI Guide</span>
        </a>
        <a
          className="flex flex-col items-center justify-center text-on-surface-variant px-4 py-1 hover:text-primary transition-all active:scale-90 duration-300 ease-out"
          href="/parent-sos"
        >
          <span className="material-symbols-outlined">location_on</span>
          <span className="font-label-md text-label-md">Location</span>
        </a>
        <button
          type="button"
          className="flex flex-col items-center justify-center text-on-surface-variant px-4 py-1 hover:text-primary transition-all active:scale-90 duration-300 ease-out"
        >
          <span className="material-symbols-outlined">settings</span>
          <span className="font-label-md text-label-md">Settings</span>
        </button>
      </nav>

      <div className="fixed top-0 left-0 w-full h-full -z-10 pointer-events-none opacity-40">
        <div className="absolute top-[10%] left-[5%] w-64 h-64 bg-primary-container/20 rounded-full blur-[100px]" />
        <div className="absolute bottom-[20%] right-[5%] w-80 h-80 bg-secondary-container/20 rounded-full blur-[120px]" />
      </div>
    </div>
  );
}
