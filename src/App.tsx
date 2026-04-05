import { lazy, Suspense, useMemo } from "react";

const demoModules = {
  "file-explorer-widget": () => import("./demo/fileExplorerWidgetDemo"),
  "help-tooltip": () => import("./demo/helpTooltipDemo"),
} as const;

type DemoPackageName = keyof typeof demoModules;

type DemoModule = {
  default: (props: { embed: boolean }) => JSX.Element;
};

type Route =
  | { kind: "home" }
  | {
      kind: "demo";
      packageName: DemoPackageName | null;
      embed: boolean;
    };

const demoCards: Array<{
  packageName: DemoPackageName;
  title: string;
  description: string;
}> = [
  {
    packageName: "file-explorer-widget",
    title: "file-explorer-widget",
    description: "Interactive canvas treemap widget with minimap and tooling.",
  },
  {
    packageName: "help-tooltip",
    title: "help-tooltip",
    description: "Animated question-mark tooltip with a tiny reusable API.",
  },
];

function getCurrentRoute(): Route {
  if (typeof window === "undefined") {
    return { kind: "home" };
  }

  const { pathname, search } = window.location;
  const params = new URLSearchParams(search);
  const embed = params.get("embed") === "true";
  const match = pathname.match(/^\/demo\/([^/]+)\/?$/);

  if (!match) {
    return { kind: "home" };
  }

  const candidate = decodeURIComponent(match[1] ?? "");
  return {
    kind: "demo",
    packageName:
      candidate in demoModules ? (candidate as DemoPackageName) : null,
    embed,
  };
}

function DemoRoute({
  packageName,
  embed,
}: {
  packageName: DemoPackageName | null;
  embed: boolean;
}) {
  const DemoComponent = useMemo(() => {
    if (!packageName) {
      return null;
    }

    return lazy(demoModules[packageName] as () => Promise<DemoModule>);
  }, [packageName]);

  if (!DemoComponent) {
    return (
      <main className={`demo-shell${embed ? " demo-shell--embed" : ""}`}>
        <div className="demo-frame demo-frame--centered">Unknown demo.</div>
      </main>
    );
  }

  return (
    <main className={`demo-shell${embed ? " demo-shell--embed" : ""}`}>
      <Suspense
        fallback={
          <div className="demo-frame demo-frame--centered">Loading demo…</div>
        }
      >
        <DemoComponent embed={embed} />
      </Suspense>
    </main>
  );
}

function HomePage() {
  return (
    <main className="site-shell">
      <header className="hero">
        <img className="hero-logo" src="/LOGO.png" alt="buildlib" />
      </header>

      <section className="demo-gallery" aria-label="Component demos">
        {demoCards.map((card) => (
          <article className="demo-card" key={card.packageName}>
            <div className="demo-card-header">
              <div>
                <h2 className="demo-card-title">{card.title}</h2>
                <p className="demo-card-description">{card.description}</p>
              </div>
              <a className="demo-card-link" href={`/demo/${card.packageName}`}>
                Open
              </a>
            </div>
            <iframe
              className="demo-card-frame"
              src={`/demo/${card.packageName}?embed=true`}
              title={`${card.title} demo`}
              loading="lazy"
            />
          </article>
        ))}
      </section>
    </main>
  );
}

export default function App() {
  const route = useMemo(() => getCurrentRoute(), []);

  if (route.kind === "demo") {
    return <DemoRoute packageName={route.packageName} embed={route.embed} />;
  }

  return <HomePage />;
}
