import { HelpTooltip } from "@buildlib/help-tooltip";

export default function HelpTooltipDemo({ embed }: { embed: boolean }) {
  return (
    <div
      className={`demo-host demo-host--tooltip${embed ? " demo-host--embed" : ""}`}
    >
      <div className="tooltip-demo-card">
        <div className="tooltip-demo-copy">
          <p className="tooltip-demo-eyebrow">help-tooltip</p>
          <h1 className="tooltip-demo-title">A playful, reusable helper.</h1>
          <p className="tooltip-demo-body">
            Hover the animated question mark to preview the package in
            isolation.
          </p>
        </div>
        <HelpTooltip
          id="website-help-tooltip-demo"
          ariaLabel="Package help"
          title="Included behaviors"
        >
          <span>Animated trigger.</span>
          <span>Keyboard-friendly tooltip.</span>
          <span>Persistent viewed state.</span>
        </HelpTooltip>
      </div>
    </div>
  );
}
