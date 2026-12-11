"use client";

import { motion } from "framer-motion";
import { ArrowUpLeft, Code2, Smartphone, Network, BrainCircuit } from "lucide-react";
import { services } from "@/lib/content";
import type { Service } from "@/lib/content";

const iconMap = {
  web: Code2,
  mobile: Smartphone,
  erp: Network,
  ai: BrainCircuit
};

function ServiceTile({ service, index }: { service: Service; index: number }) {
  const Icon = iconMap[service.icon];
  return (
    <motion.article className={`service-tile ${service.className}`} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.5, delay: index * 0.07 }}>
      <div className="tile-top"><span className="mono">{service.number} / CAPABILITY</span><Icon size={21} strokeWidth={1.35} /></div>
      <div className="tile-content">
        <h3>{service.title}</h3>
        <p>{service.description}</p>
      </div>
      <div className="tile-bottom"><span className="mono">{service.detail}</span><a href="#contact" aria-label={`اطلب خدمة ${service.title}`}><ArrowUpLeft size={18} /></a></div>
      {service.id === "platforms" && <div className="tile-decoration platform-graphic"><div /><div /><div /><div /></div>}
      {service.id === "mobile" && <div className="tile-decoration phone-graphic"><span /><span /><span /></div>}
      {service.id === "enterprise" && <div className="tile-decoration data-graphic"><span /><span /><span /><span /><span /><span /></div>}
      {service.id === "intelligence" && <div className="tile-decoration ai-graphic"><i /><i /><i /><i /><i /></div>}
    </motion.article>
  );
}

export default function Services() {
  return (
    <section className="services-section section-pad" id="services">
      <div className="container">
        <div className="section-heading">
          <div><span className="section-index mono">WHAT WE ENGINEER</span><h2>حلول تقنية<br />تخدم <span>أهدافك.</span></h2></div>
          <p>لا نبيع أدوات جاهزة. نبني الحل المناسب لطبيعة عملك، ونترك مساحة للنمو والتغيير.</p>
        </div>
        <div className="services-grid">
          {services.map((service, index) => <ServiceTile key={service.id} service={service} index={index} />)}
        </div>
      </div>
    </section>
  );
}