import Link from "next/link";
import { ArrowUpLeft } from "lucide-react";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <Link href="#home" className="brand footer-brand"><span className="brand-mark">هـ<span>.</span></span><span className="brand-copy"><strong>الحناني</strong><small>للبرمجيات</small></span></Link>
        <p>نحوّل الأفكار الطموحة<br />إلى أنظمة رقمية يعتمد عليها.</p>
        <Link href="#home" className="back-top">العودة للأعلى <ArrowUpLeft size={16} /></Link>
      </div>
      <div className="container footer-bottom"><span>© {new Date().getFullYear()} الحناني للبرمجيات. جميع الحقوق محفوظة.</span><span className="mono">BUILT WITH INTENT / صنع بعناية</span></div>
    </footer>
  );
}