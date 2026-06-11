"use client";

import { useRef } from "react";

const CHILD_AVATAR =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuCN0U9Zdrc_uYnR_zFdh3PnBsBCI4Q-9KnTQ88qkaQCbGq4uL5A3TwXsrVdZXIooYX36WitoLbsWd5_xVxBwxrH-aj5lLb-mSqfrstup3VDVF7VcEQYzAtOYSoq8r6zdQrPJw6Woqkwc6yJWh-QsfRBkNMuRrXDsUyCBkLmpVoHUrQNQBOTF6ZRFFhAsG9HDyhKA6mPhIqcXfF-lJmE-VIWT3FuydMyx9AR2lHwSnHavY1DkIYKUvSLo3rZA-cVXY0HoCU8vNISk-Tw";

const APP_ICONS = [
  {
    name: "Art Studio",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuAlEvMjjF_dr-tqZLm8IF5ShumgxeX9Isl7do4dshlR4WtWOuDtLvt31SmBh-RzCn83voX_Yrw5ef1YBxdS2QtMWj3jlYuzuKy8uxmvzgesz4Ijm29e82VZSLWX777BFbBCpGUSCngqM1fGAms18NGkyGw8aP-9aSytfPkMUnnFpaZNhVBdLhY9o_aNgE0gv23kHMOWukToNtSvmrvsr7oDKVVmS7puiwlqnER9vcotoumZtV5BjHJmEzytbJc-zQvboUWBK7OHn25x",
    bg: "bg-secondary-container",
  },
  {
    name: "Story Time",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuBnquLbXcaf-zvtv6SVEhqAdO5yxjXXbbXdopden-8tsT6o_kV2XSyj_gvwNx_MeT0m8A3F1VjaTutE1yGu2jVBe2DBCadp6hrD98DJRgcx0G2cZ00-oVXgefFMWaPBAGcxyxPOgyZ3aXZwOal82u-aObvAfK_dgfltNO9BhfAYQC4xB56Q_l57pwWJ7DPLwunuOZbPWbW0g7Nnd9WF2YH1cEigBpe10U6RjLpNYLEUECOoWw6XSRsJhPKgVI17-vZlP28SBz7kWRGR",
    bg: "bg-tertiary-fixed",
  },
  {
    name: "Space Math",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuDGZsqapiU-vr138w7xmzOAv6yplDxrkILSkDAOP6zl7PvIfVZeImyFOatQ_ED2xmCXigVW9mpcx3tTBkcab3qsoKtlx-M14rpJTFkI6VE-D-aB-R8v-pyuvCer-_stMCn27HOyBiQ-XLtAQvTVyVlBdUxzpXLaaZntBy2vHd2hgBzIEnnEgHYWrJ5YdjxQB7dpGdsgAtGk7Dlso7PwaJxzAvA9jr4KxcUdZF-xJiSwymPgzFPDNk-fIKmSl8qXX7bQwReKEPU4eBLy",
    bg: "bg-primary-fixed",
  },
  {
    name: "Brain Games",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuCDCdTrfoxeEj71-49WsirZnOMOti7vCbdPOKEqM751yasd2vM22bif4DWfhZvJ9IQRhgPx0ruMvxdN4QQ38m1100aFxkntCNZT0iuK4mb6D768yNbGmAAQhlGHvOioKeP0B65QIzVwjsVSTeqbt4BUnYc8BhpCSWcT46MI0TZj86W1uh79nApPvmO6rvCMpCeHB-sMA7rlCrhaTWdgVmEZSWXP-eEjJqA2GxC9F1IYcRreW87b1mY3EpOQmAAiToP4auTOGAJcQfHo",
    bg: "bg-secondary-fixed",
  },
];

function launchConfetti(canvas) {
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const colors = ["#004ac6", "#6cf8bb", "#3e3fcc", "#dbe1ff"];
  let particles = Array.from({ length: 50 }, () => ({
    x: canvas.width / 2,
    y: canvas.height / 2,
    dirX: (Math.random() - 0.5) * 15,
    dirY: (Math.random() - 0.5) * 15,
    color: colors[Math.floor(Math.random() * colors.length)],
    size: Math.random() * 8 + 4,
    gravity: 0.2,
  }));

  const animate = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach((p) => {
      p.x += p.dirX;
      p.y += p.dirY;
      p.dirY += p.gravity;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
    });
    particles = particles.filter((p) => p.y < canvas.height);
    if (particles.length > 0) requestAnimationFrame(animate);
  };
  animate();
}

export default function Shield() {
  const canvasRef = useRef(null);

  const handleCheckIn = () => {
    alert("Sending a hug to Umer! ❤️");
    launchConfetti(canvasRef.current);
  };

  return (
    <div className="bg-surface font-body-md text-on-surface selection:bg-primary-container selection:text-on-primary-container overflow-x-hidden min-h-screen pb-32">
      <header className="bg-surface/80 backdrop-blur-md shadow-sm shadow-primary/5 docked full-width top-0 sticky z-40">
        <div className="flex justify-between items-center w-full px-margin-mobile py-sm">
          <div className="flex items-center gap-sm">
            <div className="w-10 h-10 rounded-full border-2 border-white shadow-md overflow-hidden bg-primary-container">
              <img
                alt="Child Profile"
                className="w-full h-full object-cover"
                src={CHILD_AVATAR}
              />
            </div>
            <h1 className="font-headline-md text-headline-md text-primary font-bold">
              Hi, Yahya!
            </h1>
          </div>
          <div className="p-2 rounded-full hover:bg-surface-container-low transition-colors active:scale-95 duration-200">
            <span className="material-symbols-outlined text-primary">
              notifications
            </span>
          </div>
        </div>
      </header>

      <main className="max-w-md mx-auto px-margin-mobile py-md pb-xl">
        <section className="relative mb-lg flex flex-col items-center">
          <div className="relative w-64 h-64 flex items-center justify-center">
            <div className="absolute inset-0 rounded-full bg-primary/10 animate-ping opacity-20" />
            <div className="relative z-10 w-56 h-56 rounded-full bg-white shadow-[0_12px_40px_rgba(0,74,198,0.15)] border-4 border-primary-container flex flex-col items-center justify-center p-md text-center float-animation">
              <span
                className="material-symbols-outlined text-primary text-6xl mb-xs"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                verified_user
              </span>
              <div className="flex flex-col items-center">
                <span className="font-headline-xl text-headline-xl text-primary leading-none">
                  45
                </span>
                <span className="font-label-md text-label-md text-outline uppercase tracking-widest mt-1">
                  Minutes Left
                </span>
              </div>
            </div>
            <div className="absolute -top-2 -right-2 w-12 h-12 rounded-full bg-secondary-container flex items-center justify-center shadow-md">
              <span className="material-symbols-outlined text-on-secondary-container">
                star
              </span>
            </div>
            <div className="absolute bottom-4 -left-4 w-10 h-10 rounded-full bg-tertiary-fixed-dim flex items-center justify-center shadow-md">
              <span className="material-symbols-outlined text-on-tertiary-fixed-variant text-sm">
                bolt
              </span>
            </div>
          </div>
          <p className="mt-md text-center font-body-lg text-on-surface-variant max-w-[280px]">
            You&apos;re doing great! You have plenty of time for discovery.
          </p>
        </section>

        <section className="mb-lg">
          <div className="flex justify-between items-end mb-sm">
            <h2 className="font-headline-md text-headline-md text-on-surface">
              Your Favorites
            </h2>
            <span className="font-label-md text-label-md text-primary">
              See All
            </span>
          </div>
          <div className="grid grid-cols-2 gap-gutter">
            {APP_ICONS.map((app) => (
              <div
                key={app.name}
                className="bg-white p-md rounded-[24px] border border-outline-variant/30 shadow-sm flex flex-col items-center gap-sm active:scale-95 transition-transform duration-200 cursor-pointer"
              >
                <div
                  className={`w-16 h-16 rounded-2xl ${app.bg} flex items-center justify-center shadow-inner overflow-hidden`}
                >
                  <img alt="App Icon" className="w-12 h-12" src={app.src} />
                </div>
                <span className="font-label-md text-label-md text-on-surface">
                  {app.name}
                </span>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-xl">
          <button
            type="button"
            onClick={handleCheckIn}
            className="w-full bg-primary text-on-primary font-headline-md py-md rounded-[24px] shadow-lg shadow-primary/20 flex items-center justify-center gap-base active:scale-[0.98] active:brightness-110 transition-all duration-300"
          >
            <span
              className="material-symbols-outlined text-3xl"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              favorite
            </span>
            Check in with Parent
          </button>
          <p className="text-center mt-sm font-label-md text-label-md text-outline">
            Tap here to send a quick hello or ask for more time!
          </p>
        </section>
      </main>

      <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 pb-4 pt-2 bg-surface dark:bg-on-background border-t border-outline-variant/30 shadow-[0_-4px_20px_rgba(0,74,198,0.08)]">
        <a
          className="flex flex-col items-center justify-center bg-primary-container text-on-primary-container rounded-full px-4 py-1"
          href="/shield"
        >
          <span className="material-symbols-outlined">dashboard</span>
          <span className="font-label-md text-label-md">Dashboard</span>
        </a>
        <button
          type="button"
          className="flex flex-col items-center justify-center text-on-surface-variant dark:text-outline-variant px-4 py-1 hover:text-primary transition-all"
        >
          <span className="material-symbols-outlined">smart_toy</span>
          <span className="font-label-md text-label-md">AI Guide</span>
        </button>
        <button
          type="button"
          className="flex flex-col items-center justify-center text-on-surface-variant dark:text-outline-variant px-4 py-1 hover:text-primary transition-all"
        >
          <span className="material-symbols-outlined">settings</span>
          <span className="font-label-md text-label-md">Settings</span>
        </button>
      </nav>

      <canvas ref={canvasRef} className="confetti-canvas" />
    </div>
  );
}
