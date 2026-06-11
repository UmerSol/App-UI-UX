import Link from "next/link";

const parentFlow = [
  {
    step: 1,
    href: "/qr-link",
    title: "Link child device",
    description: "Scan QR code to connect a child's phone or tablet.",
  },
  {
    step: 2,
    href: "/dashboard",
    title: "Parent dashboard",
    description: "Overview of screen time, alerts, and family locations.",
  },
  {
    step: 3,
    href: "/nurture",
    title: "AI Guide",
    description: "Chat with Tarbee for parenting advice.",
  },
  {
    step: 4,
    href: "/parent-sos",
    title: "Live location & SOS",
    description: "Map view, address, and emergency SOS for parents.",
  },
];

const childFlow = [
  {
    step: 1,
    href: "/shield",
    title: "Kid home (shield)",
    description: "Screen time remaining and approved apps.",
  },
  {
    step: 2,
    href: "/command-centre",
    title: "Command center",
    description: "Safety ring, daily quest, and check-in with parents.",
  },
  {
    step: 3,
    href: "/quest",
    title: "Quest hub",
    description: "Earn tokens and track wishlist rewards.",
  },
  {
    step: 4,
    href: "/child-sos",
    title: "Safety signal",
    description: "Send mood + location signal to Umer.",
  },
];

function FlowSection({ title, subtitle, steps }) {
  return (
    <section className="mb-xl">
      <h2 className="font-headline-md text-headline-md text-on-surface mb-xs">
        {title}
      </h2>
      <p className="font-body-md text-on-surface-variant mb-md">{subtitle}</p>
      <ol className="space-y-sm">
        {steps.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              className="block p-md rounded-[24px] bg-surface-container-lowest border border-outline-variant/30 hover:border-primary/40 transition-colors active:scale-[0.99]"
            >
              <div className="flex items-start gap-md">
                <span className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-on-primary font-label-md text-label-md flex items-center justify-center">
                  {item.step}
                </span>
                <div>
                  <h3 className="font-headline-md text-headline-md text-on-surface">
                    {item.title}
                  </h3>
                  <p className="font-body-md text-body-md text-on-surface-variant mt-xs">
                    {item.description}
                  </p>
                </div>
              </div>
            </Link>
          </li>
        ))}
      </ol>
    </section>
  );
}

export const metadata = {
  title: "Workflow — Tarbee",
};

export default function WorkflowPage() {
  return (
    <main className="min-h-screen bg-background px-margin-mobile py-xl max-w-lg mx-auto pb-xl">
      <Link
        href="/"
        className="inline-flex items-center gap-xs text-primary font-label-md text-label-md mb-md"
      >
        <span className="material-symbols-outlined text-[20px]">
          arrow_back
        </span>
        All screens
      </Link>

      <h1 className="font-headline-xl text-headline-xl text-primary mb-lg">
        Test workflow
      </h1>

      <FlowSection
        title="Parent journey"
        subtitle="Setup → monitor → guide → emergency"
        steps={parentFlow}
      />

      <FlowSection
        title="Child journey"
        subtitle="Daily use → quests → safety signal"
        steps={childFlow}
      />

      <div className="flex flex-col gap-sm">
        <Link
          href={parentFlow[0].href}
          className="w-full py-md bg-primary text-on-primary rounded-full font-headline-md text-headline-md text-center shadow-sm active:scale-95 transition-transform"
        >
          Start parent flow
        </Link>
        <Link
          href={childFlow[0].href}
          className="w-full py-md bg-secondary text-on-secondary rounded-full font-headline-md text-headline-md text-center shadow-sm active:scale-95 transition-transform"
        >
          Start child flow
        </Link>
      </div>
    </main>
  );
}
