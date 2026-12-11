"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { ArrowDownLeft, ArrowUpLeft, MoveUpLeft } from "lucide-react";
import { useRef, type PointerEvent } from "react";

function MagneticLink() {
  const ref = useRef<HTMLAnchorElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 180, damping: 16, mass: 0.2 });
  const springY = useSpring(y, { stiffness: 180, damping: 16, mass: 0.2 });

  function handleMove(event: PointerEvent<HTMLAnchorElement>) {
    if (event.pointerType === "touch" || !ref.current) return;
    const bounds = ref.current.getBoundingClientRect();
    x.set((event.clientX - bounds.left - bounds.width / 2) * 0.16);
    y.set((event.clientY - bounds.top - bounds.height / 2) * 0.16);
  }

  function reset() { x.set(0); y.set(0); }

  return (
    <motion.a ref={ref} href="#contact" className="button-primary magnetic" style={{ x: springX, y: springY }} onPointerMove={handleMove} onPointerLeave={reset}>
      لنتحدث عن مشروعك <MoveUpLeft size={17} />
    </motion.a>
  );
}

export default function Hero() {
  return (
    <section className="hero-section" id="home">
      <div className="hero-grid container">
        <motion.div className="hero-copy" initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}>
          <div className="hero-kicker"><span className="status-dot" /> نصمم ونطوّر ما يأتي بعد الفكرة</div>
          <h1>نحوّل التعقيد<br />إلى <span>تقنية تعمل.</span></h1>
          <p className="hero-description">نحن الحناني للبرمجيات. نبني منصات رقمية وأنظمة أعمال وتطبيقات ذكية، بهندسة دقيقة وتجربة تضع الإنسان أولاً.</p>
          <div className="hero-actions">
            <MagneticLink />
            <Link href="#method" className="text-link">اكتشف كيف نعمل <ArrowDownLeft size={16} /></Link>
          </div>
          <div className="hero-footnote"><span className="mono">01 / 04</span><span>من الفكرة إلى منتج رقمي قابل للنمو</span></div>
        </motion.div>
        <div className="hero-visual" aria-label="صورة بيئة عمل هندسة برمجيات">
          <div className="visual-glow" />
          <motion.div className="hero-image-wrap" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.1, delay: 0.15 }}>
            <Image
              src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1500&q=88"
              alt="محطة عمل لتطوير البرمجيات وشاشة تعرض بيئة برمجية"
              fill
              priority
              sizes="(max-width: 900px) 100vw, 52vw"
              className="hero-image"
            />
            <div className="image-shade" />
          </motion.div>
          <motion.div className="floating-code" animate={{ y: [0, -8, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}>
            <div className="code-top"><span /><span /><span /><small>system.ts</small></div>
            <code><i>const</i> future = <b>build</b>(idea);<br /><em>await</em> future.deploy();</code>
            <div className="code-status"><span className="status-dot" /> deployment ready</div>
          </motion.div>
          <div className="visual-caption"><span className="mono">ENGINEERED TO SCALE</span><ArrowUpLeft size={17} /></div>
        </div>
      </div>
      <div className="hero-bottom container"><span className="mono">AL-HNANI SOFTWARE / EST. 2026</span><span>هندسة برمجيات. برؤية أعمال.</span></div>
    </section>
  );
}