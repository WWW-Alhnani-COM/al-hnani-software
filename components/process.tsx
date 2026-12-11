"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useTransform, useMotionValueEvent } from "framer-motion";
import { buildStages } from "@/lib/content";
import { ArrowDown, Check, ScanSearch, PanelsTopLeft, Braces, ShieldCheck } from "lucide-react";

const stageIcons = [ScanSearch, PanelsTopLeft, Braces, ShieldCheck];

export default function Process() {
  const sectionRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  const visualY = useTransform(scrollYProgress, [0, 1], [35, -55]);
  const progress = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const orbitY = useTransform(scrollYProgress, [0, 1], [-25, 45]);

  useMotionValueEvent(scrollYProgress, "change", (value) => {
    const next = Math.min(3, Math.floor(value * 4));
    setActive(next);
  });

  return (
    <section className="process-section" id="method" ref={sectionRef}>
      <div className="process-sticky">
        <div className="container process-layout">
          <div className="process-intro">
            <span className="section-index mono">OUR METHOD / 04 STEPS</span>
            <h2>كل تفصيلة<br />لها <span>سبب.</span></h2>
            <p>من أول سؤال إلى أول مستخدم، نعمل بمنهجية واضحة تجعل كل مرحلة أساساً للمرحلة التالية.</p>
            <div className="process-progress">
              <div className="progress-track"><motion.span style={{ height: progress }} /></div>
              <div className="progress-label"><span className="mono">0{active + 1}</span><span>من 04 مراحل</span></div>
            </div>
          </div>
          <div className="process-stage">
            <div className="stage-visual">
              <motion.div className="stage-orbit orbit-one" style={{ y: visualY }} />
              <motion.div className="stage-orbit orbit-two" style={{ y: orbitY }} />
              <div className="stage-grid" />
              <div className="stage-center">
                <span className="stage-center-label mono">BUILD / 0{active + 1}</span>
                {(() => { const Icon = stageIcons[active]; return <Icon size={44} strokeWidth={1.15} />; })()}
                <span className="stage-center-line" />
                <span className="mono stage-center-sub">AL-HNANI ENGINEERING</span>
              </div>
              <div className="stage-code mono">
                {buildStages[active].code.map((line) => <div key={line}><span>›</span> {line}</div>)}
                <div className="terminal-cursor" />
              </div>
              <div className="stage-corner mono">SYS / 0{active + 1}.0</div>
            </div>
            <div className="stage-copy" aria-live="polite">
              <div className="stage-tabs">
                {buildStages.map((stage, index) => (
                  <span key={stage.id} className={index === active ? "stage-tab active" : "stage-tab"}>{String(stage.id).padStart(2, "0")}</span>
                ))}
              </div>
              <motion.div key={active} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}>
                <h3>{buildStages[active].title}</h3>
                <p>{buildStages[active].description}</p>
                <div className="stage-output"><Check size={15} /><span>{buildStages[active].output}</span></div>
              </motion.div>
            </div>
          </div>
        </div>
        <div className="process-scroll-hint"><ArrowDown size={14} /><span>واصل التمرير لاستكشاف المراحل</span></div>
      </div>
    </section>
  );
}