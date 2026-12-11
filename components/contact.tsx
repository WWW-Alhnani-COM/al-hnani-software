"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpLeft, CheckCircle2, Send } from "lucide-react";

interface QuoteForm {
  name: string;
  email: string;
  service: string;
  details: string;
}

const initialForm: QuoteForm = { name: "", email: "", service: "منصة ويب أو SaaS", details: "" };

export default function Contact() {
  const [form, setForm] = useState<QuoteForm>(initialForm);
  const [sent, setSent] = useState(false);

  function updateField<K extends keyof QuoteForm>(key: K, value: QuoteForm[K]) {
    setForm((current) => ({ ...current, [key]: value }));
    setSent(false);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const subject = encodeURIComponent(`طلب عرض سعر - ${form.service}`);
    const body = encodeURIComponent(`الاسم: ${form.name}\nالبريد: ${form.email}\nالخدمة: ${form.service}\nتفاصيل المشروع:\n${form.details}`);
    window.location.href = `mailto:hello@al-hnani.com?subject=${subject}&body=${body}`;
    setSent(true);
  }

  return (
    <section className="contact-section section-pad" id="contact">
      <div className="container contact-layout">
        <div className="contact-copy">
          <span className="section-index mono">HAVE A PROJECT IN MIND?</span>
          <h2>الفكرة الأولى<br />تبدأ <span>من هنا.</span></h2>
          <p>أخبرنا عمّا تريد بناءه. سنفهم احتياجك ونعود إليك بخطوة واضحة تالية.</p>
          <div className="contact-direct"><span className="status-dot" /><span>نستقبل طلبات المشاريع والاستشارات التقنية</span></div>
        </div>
        <form className="quote-form" onSubmit={handleSubmit}>
          <div className="form-heading"><span>طلب عرض سعر</span><span className="mono">FORM / 01</span></div>
          <label>الاسم الكامل<input required minLength={2} autoComplete="name" value={form.name} onChange={(event) => updateField("name", event.target.value)} placeholder="كيف نناديك؟" /></label>
          <label>البريد الإلكتروني<input required type="email" autoComplete="email" value={form.email} onChange={(event) => updateField("email", event.target.value)} placeholder="name@company.com" dir="ltr" /></label>
          <label>نوع المشروع<select value={form.service} onChange={(event) => updateField("service", event.target.value)}><option>منصة ويب أو SaaS</option><option>تطبيق جوال</option><option>نظام ERP أو محاسبة</option><option>ذكاء اصطناعي وأتمتة</option><option>استشارة هندسية</option></select></label>
          <label>حدثنا عن مشروعك<textarea required minLength={12} rows={4} value={form.details} onChange={(event) => updateField("details", event.target.value)} placeholder="ما المشكلة التي تريد حلها؟ وما النتيجة التي تتطلع إليها؟" /></label>
          <button type="submit" className="button-primary form-submit">إرسال تفاصيل المشروع <Send size={16} /></button>
          {sent && <p className="form-feedback" role="status"><CheckCircle2 size={16} /> تم التحقق من البيانات محلياً. لم يُرسل الطلب بعد؛ يلزم تحديد قناة استقبال الطلبات.</p>}
          <p className="form-note">نموذج الواجهة جاهز. ربط الإرسال الفعلي يتطلب اعتماد بريد الشركة أو واجهة API.</p>
        </form>
      </div>
    </section>
  );
}