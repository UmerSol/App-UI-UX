"use client";

import { useEffect, useState } from "react";

const CHILD_AVATAR =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuCGJrGhZ5v4mT2lt3-ZQFEqZ-dCZV7DYMncpI4aHWAT2lKMT4RWh21ORjvrOMFqVU4NPY9DIUaf5kUqnru1Sa7emOsupp8x2QMIxSg9tHrw_sjf9AbFqBSsSVKSA_M9VNOTdfCo5x3jw5TGJU0l4pWAxYDsywdAJoTo6JOiRDXtr-xKGrf4Fc0SuamJHZ-v8BNVSZnbdYDOg7BydKsTxUVndKdEz49St-szwz5DRApxErvxQ-4cnow_RSmp_qILCZiqmVzA_SEFvUnw";

const PARENT_AVATAR =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuBGiSt2yjqBjjHzXwNjZNMmJmBUqM2AuIM_K6wPoFkXLMZK6JLqNVX_jEkOMh741Fa6rJdIbwbVPw7fdnmK-rk12w7bNVsZbD1yGhEsXtDZGZ-L6Ia9xdDfzr10kRyYjj7-QAKD86LNIpRYTrQN51TmbPvoFkRhL6Vl7CPO2VQI-87kFy8gvvYcIrFG25h7NdiccOzJYpkcMQBHtQNbrOrLbaMlO_SDwg8Izt4OSVB4VRWZ1D1smJb7bDyi-sXhdofTtrh83ctkX053";

export default function ChildSos() {
  const [showSuccess, setShowSuccess] = useState(false);
  const [selectedMood, setSelectedMood] = useState(null);

  useEffect(() => {
    const onScroll = () => {
      const header = document.querySelector("header");
      if (!header) return;
      if (window.scrollY > 10) {
        header.classList.add("shadow-md");
      } else {
        header.classList.remove("shadow-md");
      }
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const selectMood = (mood) => setSelectedMood(mood);

  const sendSignal = () => {
    setShowSuccess(true);
    document.body.classList.add("animate-pulse");
    setTimeout(() => document.body.classList.remove("animate-pulse"), 400);
  };

  const closeSuccess = () => setShowSuccess(false);

  const moodButtonClass = (mood, hoverClasses) =>
    `mood-btn flex flex-col items-center justify-center p-md border border-outline-variant rounded-[24px] transition-all group shadow-sm ${hoverClasses} ${
      selectedMood === mood
        ? "ring-4 ring-primary bg-primary-container text-on-primary-container"
        : "bg-surface-container-lowest"
    }`;

  return (
    <div className="bg-surface text-on-surface font-body-md min-h-screen flex flex-col">
      <header className="w-full top-0 sticky bg-surface dark:bg-background shadow-sm flex justify-between items-center px-margin-mobile py-sm z-50">
        <div className="flex items-center gap-sm">
          <div className="w-10 h-10 rounded-full border-4 border-surface-container-highest shadow-sm overflow-hidden">
            <img
              alt="Child profile"
              className="w-full h-full object-cover"
              src={CHILD_AVATAR}
            />
          </div>
          <span className="font-headline-md text-headline-md font-bold text-primary dark:text-primary-fixed">
            Tarbee
          </span>
        </div>
        <div className="bg-surface-container-low dark:hover:bg-surface-container-highest transition-colors active:scale-95 duration-200 px-sm py-1 rounded-full text-primary dark:text-primary-fixed font-label-md">
          🔥 5 Day Streak
        </div>
      </header>

      <main className="flex-1 flex flex-col items-center px-margin-mobile pt-sm pb-xl w-full max-w-2xl mx-auto overflow-y-auto">
        <section className="w-full text-center py-sm space-y-md">
          <h1 className="font-headline-lg-mobile text-headline-lg-mobile md:font-headline-lg md:text-headline-lg text-on-surface">
            Everything okay?
          </h1>
          <p className="text-on-surface-variant max-w-xs mx-auto">
            Tap the shield to let your parents know where you are and how you
            feel.
          </p>
        </section>

        <div className="relative flex items-center justify-center my-lg">
          <div className="absolute w-64 h-64 bg-primary rounded-full signal-pulse opacity-20" />
          <div
            className="absolute w-80 h-80 bg-primary-container rounded-full signal-pulse opacity-10"
            style={{ animationDelay: "0.5s" }}
          />
          <button
            type="button"
            onClick={sendSignal}
            className="relative z-10 w-52 h-52 bg-primary dark:bg-primary-container text-on-primary rounded-full flex flex-col items-center justify-center shadow-[0_20px_50px_rgba(0,74,198,0.3)] hover:scale-105 active:scale-90 transition-all duration-300"
          >
            <span
              className="material-symbols-outlined text-[80px] mb-2"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              shield
            </span>
            <span className="font-headline-md text-headline-md font-bold">
              SEND SIGNAL
            </span>
          </button>
        </div>

        <section className="w-full mt-lg">
          <h2 className="font-headline-md text-headline-md text-on-surface mb-md">
            How are you feeling?
          </h2>
          <div className="grid grid-cols-3 gap-sm">
            <button
              type="button"
              onClick={() => selectMood("happy")}
              className={moodButtonClass(
                "happy",
                "hover:bg-secondary-container"
              )}
            >
              <span className="text-4xl mb-2 group-hover:scale-125 transition-transform">
                😊
              </span>
              <span className="font-label-md text-label-md text-on-surface">
                Happy
              </span>
            </button>
            <button
              type="button"
              onClick={() => selectMood("nervous")}
              className={moodButtonClass(
                "nervous",
                "hover:bg-tertiary-container hover:text-on-tertiary-container"
              )}
            >
              <span className="text-4xl mb-2 group-hover:scale-125 transition-transform">
                😟
              </span>
              <span className="font-label-md text-label-md text-on-surface">
                Nervous
              </span>
            </button>
            <button
              type="button"
              onClick={() => selectMood("pickup")}
              className={moodButtonClass(
                "pickup",
                "hover:bg-primary-container hover:text-on-primary-container"
              )}
            >
              <span className="text-4xl mb-2 group-hover:scale-125 transition-transform">
                🚗
              </span>
              <span className="font-label-md text-label-md text-on-surface">
                Pick Up
              </span>
            </button>
          </div>
        </section>

        <section className="w-full mt-lg">
          <div className="bg-surface-container-lowest border border-outline-variant p-md rounded-[24px] shadow-sm flex items-center justify-between">
            <div className="flex items-center gap-md">
              <div className="w-14 h-14 rounded-full overflow-hidden border-4 border-white shadow-sm">
                <img
                  alt="Parent avatar"
                  className="w-full h-full object-cover"
                  src={PARENT_AVATAR}
                />
              </div>
              <div>
                <p className="font-headline-md text-headline-md text-on-surface">
                  Umer
                </p>
                <p className="font-label-md text-label-md text-on-surface-variant">
                  Available now
                </p>
              </div>
            </div>
            <a
              className="w-14 h-14 bg-secondary text-on-secondary rounded-full flex items-center justify-center hover:bg-on-secondary-container transition-colors shadow-lg active:scale-90"
              href="tel:1234567890"
            >
              <span
                className="material-symbols-outlined text-3xl"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                call
              </span>
            </a>
          </div>
        </section>

        <div className="mt-lg w-full flex items-center justify-center gap-sm bg-surface-container py-sm px-md rounded-full">
          <span
            className="material-symbols-outlined text-primary"
            style={{ fontVariationSettings: "'FILL' 1" }}
          >
            location_on
          </span>
          <span className="text-on-surface-variant font-label-md">
            Sharing live location with Umer
          </span>
        </div>
      </main>

      <div
        className={`fixed inset-0 bg-on-background/60 backdrop-blur-sm z-[100] flex items-center justify-center transition-opacity duration-300 ${
          showSuccess
            ? "opacity-100"
            : "opacity-0 pointer-events-none"
        }`}
      >
        <div
          className={`bg-surface w-4/5 max-w-sm p-xl rounded-[32px] text-center transform transition-transform duration-300 shadow-2xl ${
            showSuccess ? "scale-100" : "scale-90"
          }`}
        >
          <div className="w-20 h-20 bg-secondary-container text-on-secondary-container rounded-full flex items-center justify-center mx-auto mb-md">
            <span className="material-symbols-outlined text-5xl">
              check_circle
            </span>
          </div>
          <h2 className="font-headline-lg-mobile text-headline-lg-mobile text-on-surface mb-sm">
            Signal Sent!
          </h2>
          <p className="text-on-surface-variant mb-lg">
            Umer is notified and can see where you are.
          </p>
          <button
            type="button"
            onClick={closeSuccess}
            className="w-full py-md bg-primary text-on-primary rounded-full font-headline-md shadow-lg active:scale-95 transition-transform"
          >
            Got it
          </button>
        </div>
      </div>

      <nav className="fixed bottom-0 w-full z-50 flex justify-around items-center px-4 py-2 pb-6 bg-surface dark:bg-surface-container-lowest shadow-[0_-4px_10px_rgba(0,0,0,0.05)] rounded-t-xl">
        <a
          className="flex flex-col items-center justify-center text-outline dark:text-outline-variant px-6 py-1 hover:text-primary dark:hover:text-primary-fixed active:scale-90 transition-transform duration-150"
          href="/command-centre"
        >
          <span className="material-symbols-outlined">home</span>
          <span className="font-label-md text-label-md">My Hub</span>
        </a>
        <a
          className="flex flex-col items-center justify-center bg-secondary-container dark:bg-on-secondary-container text-on-secondary-container dark:text-on-secondary-fixed rounded-full px-6 py-1 active:scale-90 transition-transform duration-150"
          href="/child-sos"
        >
          <span className="material-symbols-outlined filled-icon">
            military_tech
          </span>
          <span className="font-label-md text-label-md">Quest</span>
        </a>
        <button
          type="button"
          className="flex flex-col items-center justify-center text-outline dark:text-outline-variant px-6 py-1 hover:text-primary dark:hover:text-primary-fixed active:scale-90 transition-transform duration-150"
        >
          <span className="material-symbols-outlined">mail</span>
          <span className="font-label-md text-label-md">Inbox</span>
        </button>
      </nav>
    </div>
  );
}
