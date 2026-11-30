import Image from "next/image";
import { Project } from "@/data/projects";

export function ProjectVisual({ project, compact = false }: { project: Project; compact?: boolean }) {
  if (project.image) {
    return (
      <div className={`project-visual project-visual--image ${compact ? "project-visual--compact" : ""}`}>
        <Image src={project.image} alt={`${project.name} prototype interface`} fill sizes={compact ? "(max-width: 760px) 100vw, 42vw" : "(max-width: 760px) 100vw, 70vw"} />
        <span className="visual-caption">Prototype interface</span>
      </div>
    );
  }

  return (
    <div className={`project-visual project-visual--art project-visual--${project.tone} ${compact ? "project-visual--compact" : ""}`} aria-label={`${project.name} concept graphic`}>
      <div className="art-topline"><span>{project.shortName}</span><span>CASE / 0{project.year.slice(-1)}</span></div>
      {project.slug === "marginlens" ? (
        <div className="margin-art">
          <div className="art-metric"><span>Gross margin</span><strong>72.8<span>%</span></strong><small>+8.4% this period</small></div>
          <div className="art-chart"><div /><div /><div /><div /><div /><div /><div /></div>
          <div className="art-floor"><i /> Margin floor <b>65%</b></div>
        </div>
      ) : project.slug === "trusttap" ? (
        <div className="trust-art">
          <div className="message-bubble"><span className="mini-label">MESSAGE CHECK</span><p>“Your account will be blocked today. Share your OTP to verify.”</p></div>
          <div className="trust-result"><span className="risk-ring">!</span><div><small>RISK SIGNALS</small><strong>Pause and verify</strong></div></div>
          <div className="trust-tags"><span>Urgency</span><span>OTP request</span><span>Impersonation</span></div>
        </div>
      ) : project.slug === "legacylens" ? (
        <div className="legacy-art">
          <div className="legacy-code"><span>01 / INPUT</span><code>CALL CUSTOMER-LEDGER</code><code>IF STATUS = &quot;ACTIVE&quot;</code><code>PERFORM UPDATE-BALANCE</code></div>
          <div className="agent-nodes"><span>Logic Tracer</span><i>↘</i><span>Risk Analyst</span><i>↗</i><span>Modernization</span></div>
          <div className="legacy-report"><b>ONBOARDING PACKET</b><span>Business flow · risks · next steps</span></div>
        </div>
      ) : project.slug === "rudra-traffic" ? (
        <div className="traffic-art"><div className="traffic-network"><i /><i /><i /><i /><i /><i /><span>+</span></div><div className="signal-card"><span className="signal-lights"><i /><i /><i /></span><small>JUNCTION 04</small><strong>Adaptive phase</strong><b>32 sec <em>+8 sec</em></b></div><div className="traffic-footer"><span>DEMAND FORECAST</span><span>5 MIN</span></div></div>
      ) : project.slug === "hpc-backdoor-detection" ? (
        <div className="hpc-art"><div className="waveform"><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /></div><div className="hpc-readout"><span>TRACE ANOMALY</span><strong>Δ runtime signals</strong><small>Clean baseline · 1,000 traces</small></div><div className="hpc-index"><b>TPR</b><span>FPR</span><span>F1</span><span>AUROC</span></div></div>
      ) : (
        <div className="shadow-art"><div className="shadow-table"><span>PLAYER</span><span>EVENTS</span><span>SCORE</span><b>Field A</b><i>18</i><strong>86</strong><b>Field B</b><i>15</i><strong>72</strong><b>Field C</b><i>12</i><strong>61</strong></div><div className="shadow-bars"><i /><i /><i /><i /><i /><i /><i /><i /></div><div className="shadow-caption">DATA → PATTERN → DECISION</div></div>
      )}
      <span className="visual-caption">Illustrative interface · sample data</span>
    </div>
  );
}
