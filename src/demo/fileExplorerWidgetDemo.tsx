import { useMemo } from "react";
import {
  TreeMapView,
  compileTreeMapModel,
  type TreeMapModelJson,
} from "@buildlib/file-explorer-widget";

const demoData: TreeMapModelJson = {
  rootPath: "/workspace",
  nodes: [
    { name: "workspace", parent: -1, size: 1320, isDirectory: true },
    { name: "packages", parent: 0, size: 760, isDirectory: true },
    { name: "website", parent: 0, size: 220, isDirectory: true },
    { name: "distribution", parent: 0, size: 170, isDirectory: true },
    { name: "README.md", parent: 0, size: 90, isDirectory: false },
    { name: "file-explorer-widget", parent: 1, size: 430, isDirectory: true },
    { name: "help-tooltip", parent: 1, size: 210, isDirectory: true },
    { name: "common", parent: 1, size: 120, isDirectory: true },
    { name: "src", parent: 2, size: 160, isDirectory: true },
    { name: "public", parent: 2, size: 60, isDirectory: true },
    { name: "logo.svg", parent: 2, size: 30, isDirectory: false },
    { name: "index.html", parent: 2, size: 30, isDirectory: false },
    { name: "manifest.ts", parent: 3, size: 70, isDirectory: false },
    { name: "cli.ts", parent: 3, size: 60, isDirectory: false },
    { name: "README.md", parent: 3, size: 40, isDirectory: false },
    { name: "TreeMap.tsx", parent: 5, size: 120, isDirectory: false },
    { name: "TreeMapRenderer.ts", parent: 5, size: 180, isDirectory: false },
    { name: "TreeMap.css", parent: 5, size: 40, isDirectory: false },
    { name: "HelpTooltip.tsx", parent: 6, size: 110, isDirectory: false },
    { name: "HelpTooltip.css", parent: 6, size: 60, isDirectory: false },
    { name: "index.ts", parent: 6, size: 40, isDirectory: false },
    { name: "oklch.ts", parent: 7, size: 70, isDirectory: false },
    { name: "colors.ts", parent: 7, size: 50, isDirectory: false },
    { name: "App.tsx", parent: 8, size: 70, isDirectory: false },
    { name: "main.tsx", parent: 8, size: 50, isDirectory: false },
    { name: "routes.tsx", parent: 8, size: 40, isDirectory: false },
    { name: "hero.png", parent: 9, size: 35, isDirectory: false },
    { name: "grid.png", parent: 9, size: 25, isDirectory: false },
  ],
};

export default function FileExplorerWidgetDemo({ embed }: { embed: boolean }) {
  const data = useMemo(() => compileTreeMapModel(demoData), []);

  return (
    <div className={`demo-host${embed ? " demo-host--embed" : ""}`}>
      <TreeMapView data={data} minVisibleSize={1} />
    </div>
  );
}
