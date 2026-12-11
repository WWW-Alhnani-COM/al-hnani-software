export interface Service {
  id: string;
  number: string;
  title: string;
  description: string;
  detail: string;
  className: string;
  icon: "web" | "mobile" | "erp" | "ai";
}

export interface BuildStage {
  id: number;
  title: string;
  description: string;
  output: string;
  metric: string;
  code: string[];
}

export const services: Service[] = [
  {
    id: "platforms",
    number: "01",
    title: "منصات الويب",
    description: "منصات رقمية سريعة وقابلة للتوسع، مصممة حول طريقة عملك واحتياجات عملائك.",
    detail: "Next.js · APIs · SaaS",
    className: "service-platforms",
    icon: "web"
  },
  {
    id: "mobile",
    number: "02",
    title: "تطبيقات الجوال",
    description: "تجارب iOS وAndroid تربط خدماتك بالمستخدم أينما كان.",
    detail: "iOS · Android · Cross-platform",
    className: "service-mobile",
    icon: "mobile"
  },
  {
    id: "enterprise",
    number: "03",
    title: "أنظمة ERP والمحاسبة",
    description: "إدارة مترابطة للمبيعات والمخزون والموارد البشرية والعمليات المالية.",
    detail: "ERP · Finance · Operations",
    className: "service-enterprise",
    icon: "erp"
  },
  {
    id: "intelligence",
    number: "04",
    title: "الذكاء الاصطناعي",
    description: "أتمتة ذكية ومساعدات رقمية وتكاملات تختصر العمل المتكرر.",
    detail: "AI · Automation · Integrations",
    className: "service-intelligence",
    icon: "ai"
  }
];

export const buildStages: BuildStage[] = [
  {
    id: 1,
    title: "نفهم العمل قبل كتابة الكود",
    description: "نحلل أهداف المشروع، المستخدمين، العمليات والتحديات، ثم نحوّلها إلى متطلبات واضحة وبنية تقنية قابلة للنمو.",
    output: "وثيقة متطلبات + مخطط معماري",
    metric: "DISCOVERY / ARCHITECTURE",
    code: ["requirements.map()", "domain.define()", "architecture.validate()"]
  },
  {
    id: 2,
    title: "نصمم التجربة التي يستحقها المستخدم",
    description: "نرسم مسارات الاستخدام ونبني نظام تصميم متسقاً، ثم نختبر وضوح الواجهات قبل الانتقال إلى التطوير.",
    output: "نظام تصميم + نماذج تفاعلية",
    metric: "UX / INTERFACE SYSTEM",
    code: ["journey.map()", "tokens.compose()", "prototype.test()"]
  },
  {
    id: 3,
    title: "نبني نظاماً متماسكاً من الداخل",
    description: "نطوّر الواجهات والخدمات وقواعد البيانات، مع اختبارات وتكاملات تحافظ على جودة المنتج واستقراره.",
    output: "تطبيق متكامل + اختبارات",
    metric: "ENGINEERING / DATA",
    code: ["services.build()", "database.migrate()", "quality.verify()"]
  },
  {
    id: 4,
    title: "نطلق بثقة ونبقى إلى جانبك",
    description: "نجهّز بيئة الإنتاج، ونضبط المراقبة والحماية والنسخ الاحتياطي، ثم نتابع الأداء والتحسين.",
    output: "إطلاق سحابي + مراقبة",
    metric: "CLOUD / SECURITY",
    code: ["release.deploy()", "security.audit()", "system.observe()"]
  }
];