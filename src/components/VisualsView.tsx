import { VIZ_GROUPS } from "../data/types";
import type { VizGroup } from "../data/types";

type Props = {
  group: VizGroup;
  cover: boolean;
  onGroup: (group: VizGroup) => void;
  onCover: (cover: boolean) => void;
};

function Box({
  n,
  label,
  sub,
  cover,
  tone,
}: {
  n?: string;
  label: string;
  sub?: string;
  cover: boolean;
  tone?: "accent" | "good" | "warn" | "bad";
}) {
  return (
    <div className={tone ? `box ${tone}` : "box"}>
      {n ? <div className="n">{n}</div> : null}
      <div className="label">{cover ? "" : label}</div>
      {sub && !cover ? <div className="sub">{sub}</div> : null}
    </div>
  );
}

export function VisualsView({ group, cover, onGroup, onCover }: Props) {
  return (
    <section>
      <p className="muted">
        Memorize the layout, cover labels, recite left to right. Letters stay on
        the boxes.
      </p>
      <div className="chips">
        {VIZ_GROUPS.map((name) => (
          <button
            key={name}
            type="button"
            className={group === name ? "chip active" : "chip"}
            onClick={() => onGroup(name)}
          >
            {name}
          </button>
        ))}
      </div>
      <label className="toggle-row">
        <span>Cover labels</span>
        <input
          type="checkbox"
          checked={cover}
          onChange={(e) => onCover(e.target.checked)}
        />
      </label>

      {group === "Sequence" ? (
        <div className="viz">
          <h2>FIRST fork</h2>
          <p className="hint">Recite the situation, then the move under it.</p>
          <div className="boxes four">
            <Box n="1" cover={cover} label="Person blocks progress" sub="Issue log" />
            <Box n="2" cover={cover} label="You do not understand them" sub="Meet them" />
            <Box n="3" cover={cover} label="Fight about comms / scope / change" sub="Open that plan" />
            <Box n="4" cover={cover} label="Baselines must move" sub="Change request" tone="accent" />
          </div>
          <h2>Compliance</h2>
          <div className="boxes">
            <Box n="1" cover={cover} label="Mandatory law or safety rule" />
            <Box n="2" cover={cover} label="Legal / SME if the how is unclear" />
            <Box n="3" cover={cover} label="Then change request — never only a risk log" tone="accent" />
          </div>
        </div>
      ) : null}

      {group === "Numbers" ? (
        <div className="viz">
          <h2>SPI / CPI compass</h2>
          <p className="hint">
            SPI = Schedule Performance Index (EV ÷ PV). CPI = Cost Performance
            Index (EV ÷ AC).
          </p>
          <div className="compass">
            <Box cover={cover} tone="good" label="Under and ahead" sub="CPI > 1 · SPI > 1" />
            <Box cover={cover} tone="warn" label="Over and ahead" sub="CPI < 1 · SPI > 1" />
            <Box cover={cover} tone="warn" label="Under and behind" sub="CPI > 1 · SPI < 1" />
            <Box cover={cover} tone="bad" label="Over and behind" sub="CPI < 1 · SPI < 1" />
          </div>
          <h2>EV always first</h2>
          <div className="boxes two">
            <Box cover={cover} label="CV = EV − AC" sub="Cost Variance" />
            <Box cover={cover} label="SV = EV − PV" sub="Schedule Variance" />
            <Box cover={cover} label="CPI = EV ÷ AC" sub="Cost Performance Index" />
            <Box cover={cover} label="SPI = EV ÷ PV" sub="Schedule Performance Index" />
          </div>
          <h2>O, M, P</h2>
          <div className="boxes">
            <Box n="O" cover={cover} label="Optimistic" sub="Best case if everything goes right" />
            <Box n="M" cover={cover} label="Most likely" sub="Realistic value. Weighted 4× in PERT" />
            <Box n="P" cover={cover} label="Pessimistic" sub="Worst case if things go badly" />
          </div>
          <h2>Which formula</h2>
          <div className="boxes two">
            <Box n="1" cover={cover} label="Triangular" sub="(O + M + P) ÷ 3" />
            <Box n="2" cover={cover} tone="accent" label="PERT / beta" sub="(O + 4M + P) ÷ 6" />
          </div>
          <h2>Compression</h2>
          <div className="boxes two">
            <Box cover={cover} tone="bad" label="Crash" sub="Add resources. Cost up. Use when CPI > 1." />
            <Box cover={cover} tone="warn" label="Fast-track" sub="Overlap work. Risk and rework up." />
          </div>
        </div>
      ) : null}

      {group === "Agile" ? (
        <div className="viz">
          <h2>Do not swap these</h2>
          <div className="boxes">
            <Box n="1" cover={cover} tone="accent" label="Product backlog" sub="Artifact. Product owner orders it." />
            <Box n="2" cover={cover} tone="warn" label="Kanban" sub="Method. Limits WIP (Work in Progress)." />
            <Box n="3" cover={cover} label="Scope statement" sub="Predictive. Decomposes into the WBS." />
          </div>
          <h2>Which event</h2>
          <div className="boxes">
            <Box cover={cover} label="Daily scrum" sub="15 min. Next 24 hours. Not customers." />
            <Box cover={cover} tone="accent" label="Sprint review" sub="Inspect the product with stakeholders." />
            <Box cover={cover} tone="good" label="Retrospective" sub="Inspect the process. Prevent repeats." />
          </div>
          <h2>Who owns what</h2>
          <div className="boxes">
            <Box cover={cover} tone="accent" label="Product owner" sub="Priority and value." />
            <Box cover={cover} label="Developers" sub="How much, how, who. Self-organizing." />
            <Box cover={cover} label="Scrum master" sub="Coach. Remove impediments." />
          </div>
        </div>
      ) : null}

      {group === "People" ? (
        <div className="viz">
          <h2>McGregor — do not reverse</h2>
          <div className="boxes two">
            <Box cover={cover} tone="bad" label="Theory X" sub="Extra control. Micromanager." />
            <Box cover={cover} tone="good" label="Theory Y" sub="Trust. People like work. PMP default." />
          </div>
          <h2>Herzberg</h2>
          <div className="boxes">
            <Box cover={cover} tone="accent" label="Motivators" sub="Achievement, recognition, growth" />
            <Box cover={cover} label="Hygiene" sub="Pay, conditions, security — not motivation" />
          </div>
          <h2>Conflict — best at the top</h2>
          <div className="boxes">
            <Box n="1" cover={cover} tone="accent" label="Collaborate / problem-solve" />
            <Box n="2" cover={cover} label="Compromise" />
            <Box n="3" cover={cover} label="Force · Smooth · Withdraw" sub="Almost never first" />
          </div>
        </div>
      ) : null}
    </section>
  );
}
