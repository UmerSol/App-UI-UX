"use client";

import { useEffect } from "react";

const PARENT_AVATAR =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuD8A0XNlwRXyhGSNIHDi_l8Ov2-BV5a6v5ub1UiPTCWbHHdC4_qFHXOl_xwcGzhlOz9djDYbEgJKvH_lavmisJB_sUJbReqGXb_g7mkHmIdAmo0p8x59i7IFsjN2jYUbbnbqX0HLab1ehXJukX1qxzGUpd8CYr8GPUlkY9MPjL-wV-Llqs_5JawrdA6TG5RZRaEjFV3AZnUfeI9ESMkV91GBovPPKc8_2LSu3PxjBvH54MeyMsDGhprrbLR7KuX-PjmVYIZuKPyT-uW";

const MAP_IMAGE =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuCsIVQPNfIN-cUsm0wy4LhRKFNSaRzD-7kbxM59AV3myDPBTRbwwFiS1IUnJPdmety6M3XHPlATVulroI8UjdkA7WVxa4MJ1VQPp2OR6ZB-E2LmOXbBAM5KWI3e8ZSu9w3EJbitnZsE92Wh8JxKlbfM479e6FYT3BAnG8TEcimeWMEuyHec7W1Px4kQI1jD1rakqC3WYitetT7Qitntr6BaMkHiOSh-LwnDb-0jmk6qCCyCRsigQongBiNmKj6fYDjVNsVml6XdRZ6L";

export default function Dashboard() {
  useEffect(() => {
    const rings = document.querySelectorAll(".progress-ring-circle");
    rings.forEach((ring) => {
      const radius = ring.r.baseVal.value;
      const circumference = radius * 2 * Math.PI;
      ring.style.strokeDasharray = `${circumference} ${circumference}`;
      const offset = circumference - 0.75 * circumference;
      ring.style.strokeDashoffset = String(offset);
    });
  }, []);

  return (
    <div className="bg-background text-on-surface min-h-screen pb-32">
      <header className="fixed top-0 z-50 w-full bg-surface/80 backdrop-blur-md shadow-sm shadow-primary/5 flex justify-between items-center px-margin-mobile py-sm h-16">
        <div className="flex items-center gap-sm">
          <div className="w-10 h-10 rounded-full border-4 border-surface-container-lowest shadow-sm overflow-hidden bg-primary-container">
            <img
              alt="Parent Profile"
              className="w-full h-full object-cover"
              src={PARENT_AVATAR}
            />
          </div>
          <h1 className="font-headline-md text-headline-md text-primary font-bold">
            Tarbee
          </h1>
        </div>
        <button
          type="button"
          className="w-10 h-10 flex items-center justify-center rounded-full text-on-surface-variant hover:bg-surface-container-low transition-colors active:scale-95 duration-200"
        >
          <span className="material-symbols-outlined">notifications</span>
        </button>
      </header>

      <main className="mt-20 px-margin-mobile md:px-margin-desktop max-w-7xl mx-auto space-y-md">
        <section className="py-sm">
          <h2 className="font-headline-lg-mobile text-headline-lg-mobile text-on-surface">
            Hello, Umer
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant">
            Here is how your family is doing today.
          </p>
        </section>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-base">
          <button
            type="button"
            className="flex flex-col items-center justify-center p-md rounded-[24px] bg-primary text-on-primary shadow-lg shadow-primary/20 hover:brightness-110 transition-all active:scale-95 group"
          >
            <span className="material-symbols-outlined mb-base scale-125">
              pause_circle
            </span>
            <span className="font-label-md text-label-md">Pause Internet</span>
          </button>
          <button
            type="button"
            className="flex flex-col items-center justify-center p-md rounded-[24px] glass-card text-primary shadow-sm hover:bg-surface-container-low transition-all active:scale-95 group"
          >
            <span className="material-symbols-outlined mb-base scale-125">
              location_on
            </span>
            <span className="font-label-md text-label-md">View Location</span>
          </button>
          <button
            type="button"
            className="flex flex-col items-center justify-center p-md rounded-[24px] glass-card text-on-surface-variant shadow-sm hover:bg-surface-container-low transition-all active:scale-95 group"
          >
            <span className="material-symbols-outlined mb-base scale-125">
              timer
            </span>
            <span className="font-label-md text-label-md">Set Limits</span>
          </button>
          <button
            type="button"
            className="flex flex-col items-center justify-center p-md rounded-[24px] glass-card text-on-surface-variant shadow-sm hover:bg-surface-container-low transition-all active:scale-95 group"
          >
            <span className="material-symbols-outlined mb-base scale-125">
              add
            </span>
            <span className="font-label-md text-label-md">New Profile</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-md">
          <div className="md:col-span-1 rounded-[24px] bg-white p-md shadow-sm border border-outline-variant/30 flex flex-col items-center justify-center space-y-md">
            <div className="w-full flex justify-between items-center">
              <h3 className="font-headline-md text-headline-md text-on-surface">
                Today&apos;s Activity
              </h3>
              <span className="material-symbols-outlined text-on-surface-variant">
                more_horiz
              </span>
            </div>
            <div className="relative flex items-center justify-center">
              <svg className="w-48 h-48">
                <circle
                  className="text-surface-variant"
                  cx="96"
                  cy="96"
                  fill="transparent"
                  r="80"
                  stroke="currentColor"
                  strokeWidth="12"
                />
                <circle
                  className="text-secondary progress-ring-circle"
                  cx="96"
                  cy="96"
                  fill="transparent"
                  r="80"
                  stroke="currentColor"
                  strokeDasharray="502.65"
                  strokeDashoffset="150"
                  strokeLinecap="round"
                  strokeWidth="12"
                />
              </svg>
              <div className="absolute flex flex-col items-center">
                <span className="font-headline-lg text-headline-lg text-on-surface">
                  3h 45m
                </span>
                <span className="font-label-md text-label-md text-on-surface-variant">
                  Limit: 5h
                </span>
              </div>
            </div>
            <div className="w-full flex justify-around text-center">
              <div>
                <p className="font-headline-md text-headline-md text-secondary">
                  82%
                </p>
                <p className="font-label-md text-label-md text-on-surface-variant">
                  Usage
                </p>
              </div>
              <div className="border-r border-outline-variant" />
              <div>
                <p className="font-headline-md text-headline-md text-primary">
                  12
                </p>
                <p className="font-label-md text-label-md text-on-surface-variant">
                  Apps Used
                </p>
              </div>
            </div>
          </div>

          <div className="md:col-span-2 rounded-[24px] bg-white p-md shadow-sm border border-outline-variant/30 space-y-md">
            <div className="flex justify-between items-center">
              <h3 className="font-headline-md text-headline-md text-on-surface">
                Recent Alerts
              </h3>
              <button
                type="button"
                className="text-primary font-label-md text-label-md"
              >
                View All
              </button>
            </div>
            <div className="space-y-sm">
              <div className="flex items-center gap-md p-sm bg-surface-container-low rounded-xl border border-transparent hover:border-secondary/20 transition-all cursor-pointer">
                <div className="w-12 h-12 rounded-full bg-error-container text-on-error-container flex items-center justify-center">
                  <span className="material-symbols-outlined">block</span>
                </div>
                <div className="flex-1">
                  <h4 className="font-label-md text-label-md text-on-surface">
                    Unsafe site blocked
                  </h4>
                  <p className="text-sm text-on-surface-variant">
                    Ali tried to access &quot;unfiltered-chat.net&quot;
                  </p>
                </div>
                <span className="text-xs text-on-surface-variant font-medium">
                  10m ago
                </span>
              </div>
              <div className="flex items-center gap-md p-sm bg-surface-container-low rounded-xl border border-transparent hover:border-secondary/20 transition-all cursor-pointer">
                <div className="w-12 h-12 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center">
                  <span className="material-symbols-outlined">timer_off</span>
                </div>
                <div className="flex-1">
                  <h4 className="font-label-md text-label-md text-on-surface">
                    Time limit reached
                  </h4>
                  <p className="text-sm text-on-surface-variant">
                    Entertainment limit for Hamza ended
                  </p>
                </div>
                <span className="text-xs text-on-surface-variant font-medium">
                  1h ago
                </span>
              </div>
              <div className="flex items-center gap-md p-sm bg-surface-container-low rounded-xl border border-transparent hover:border-secondary/20 transition-all cursor-pointer">
                <div className="w-12 h-12 rounded-full bg-surface-variant text-primary flex items-center justify-center">
                  <span className="material-symbols-outlined">
                    download_for_offline
                  </span>
                </div>
                <div className="flex-1">
                  <h4 className="font-label-md text-label-md text-on-surface">
                    New App Request
                  </h4>
                  <p className="text-sm text-on-surface-variant">
                    Yahya wants to download &quot;Creative Canvas AI&quot;
                  </p>
                </div>
                <span className="text-xs text-on-surface-variant font-medium">
                  2h ago
                </span>
              </div>
            </div>
          </div>
        </div>

        <section className="rounded-[24px] overflow-hidden bg-white shadow-sm border border-outline-variant/30 h-64 relative group cursor-pointer">
          <img
            alt="Map"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            src={MAP_IMAGE}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-on-surface/40 to-transparent" />
          <div className="absolute bottom-md left-md right-md flex justify-between items-end text-white">
            <div>
              <h3 className="font-headline-md text-headline-md">
                Current Locations
              </h3>
              <p className="text-sm opacity-90">
                Hamza is at School • Ali is at Home
              </p>
            </div>
            <div className="bg-primary px-md py-sm rounded-full font-label-md text-label-md flex items-center gap-xs">
              <span className="material-symbols-outlined text-[20px]">
                my_location
              </span>
              Open Maps
            </div>
          </div>
        </section>
      </main>

      <nav className="fixed bottom-0 left-0 w-full z-50 bg-surface dark:bg-on-background border-t border-outline-variant/30 shadow-[0_-4px_20px_rgba(0,74,198,0.08)] flex justify-around items-center px-4 pb-4 pt-2 rounded-t-xl">
        <a
          className="flex flex-col items-center justify-center bg-primary-container text-on-primary-container rounded-full px-4 py-1 active:scale-90 duration-300 ease-out"
          href="/dashboard"
        >
          <span className="material-symbols-outlined">dashboard</span>
          <span className="font-label-md text-label-md">Dashboard</span>
        </a>
        <a
          className="flex flex-col items-center justify-center text-on-surface-variant dark:text-outline-variant px-4 py-1 hover:text-primary dark:hover:text-primary-fixed transition-all active:scale-90 duration-300 ease-out"
          href="/nurture"
        >
          <span className="material-symbols-outlined">smart_toy</span>
          <span className="font-label-md text-label-md">AI Guide</span>
        </a>
        <a
          className="flex flex-col items-center justify-center text-on-surface-variant dark:text-outline-variant px-4 py-1 hover:text-primary dark:hover:text-primary-fixed transition-all active:scale-90 duration-300 ease-out"
          href="/parent-sos"
        >
          <span className="material-symbols-outlined">location_on</span>
          <span className="font-label-md text-label-md">Location</span>
        </a>
        <a
          className="flex flex-col items-center justify-center text-on-surface-variant dark:text-outline-variant px-4 py-1 hover:text-primary dark:hover:text-primary-fixed transition-all active:scale-90 duration-300 ease-out"
          href="#"
        >
          <span className="material-symbols-outlined">settings</span>
          <span className="font-label-md text-label-md">Settings</span>
        </a>
      </nav>
    </div>
  );
}
