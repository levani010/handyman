import { useEffect, useState } from 'react';
import {
  Hammer,
  Phone,
  MessageCircle,
  Droplets,
  Wrench,
  ShieldCheck,
  Clock,
  Sparkles,
  ThumbsUp,
  Menu,
  X,
  CheckCircle2,
  MapPin,
  Mail,
  ArrowLeft,
  PaintRoller,
  ShowerHead,
  HousePlug,
  ToolCase,
  Frame,
  HardHat,
} from 'lucide-react';

const PHONE_DISPLAY = '050-123-4567';
const PHONE_DIAL = '972501234567';
const WHATSAPP_NUMBER = '972501234567';
const WHATSAPP_MSG = encodeURIComponent('שלום, אשמח לקבל הצעת מחיר לעבודה בביתי.');

type Section = 'home' | 'about' | 'services' | 'why' | 'contact';

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links: { id: Section; label: string }[] = [
    { id: 'home', label: 'בית' },
    { id: 'about', label: 'הסיפור שלי' },
    { id: 'services', label: 'שירותים' },
    { id: 'why', label: 'למה לבחור בי' },
    { id: 'contact', label: 'צור קשר' },
  ];

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-ink-50/95 shadow-lg shadow-ink-900/10 backdrop-blur-sm' : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2 sm:px-6 sm:py-3 lg:px-8">
        <a href="#home" className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary-500 text-white shadow-lg shadow-primary-500/40 sm:h-10 sm:w-10 sm:rounded-xl">
            <Hammer className="h-4 w-4 sm:h-5 sm:w-5" strokeWidth={2.5} />
          </div>
          <div className="flex flex-col leading-none">
            <span className="text-base font-black text-primary-600 sm:text-lg">באים לסדר</span>
            <span className="hidden text-[11px] font-semibold text-ink-300 sm:block">פתרונות בית מלאכה ואינסטלציה קלה</span>
          </div>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                className="rounded-lg px-4 py-2 text-sm font-bold text-ink-200 transition-colors hover:bg-primary-500/15 hover:text-primary-600"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-2 md:flex">
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MSG}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-accent-500 px-4 py-2.5 text-sm font-bold text-white shadow-lg shadow-accent-500/30 transition-all hover:bg-accent-400 hover:shadow-xl hover:shadow-accent-500/40"
          >
            <MessageCircle className="h-4 w-4" strokeWidth={2.5} />
            WhatsApp
          </a>
        </div>

        <button
          onClick={() => setOpen((v) => !v)}
          className="flex h-10 w-10 items-center justify-center rounded-lg text-ink-100 md:hidden"
          aria-label="תפריט"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-ink-700 bg-ink-50 md:hidden">
          <ul className="flex flex-col px-4 py-3">
            {links.map((l) => (
              <li key={l.id}>
                <a
                  href={`#${l.id}`}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-4 py-3 text-sm font-bold text-ink-200 hover:bg-primary-500/15 hover:text-primary-600"
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li className="mt-2">
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MSG}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-xl bg-accent-500 px-4 py-3 text-sm font-bold text-white"
              >
                <MessageCircle className="h-4 w-4" strokeWidth={2.5} />
                פנייה ב-WhatsApp
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section id="home" className="relative flex min-h-[100svh] items-center overflow-hidden bg-ink-900">
      <div className="absolute inset-0">
        <img
          src="https://images.pexels.com/photos/5691613/pexels-photo-5691613.jpeg?auto=compress&cs=tinysrgb&w=1920"
          alt="בעל מקצוע מורח שפכטל על הקיר עם ציוד צביעה ברקע"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-l from-ink-900/90 via-ink-900/50 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-900/80 via-transparent to-ink-900/20" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pt-24 pb-10 sm:px-6 sm:pt-28 sm:pb-16 lg:px-8">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-500/15 px-3 py-1 text-xs font-bold text-primary-300 ring-1 ring-primary-400/40 animate-fade-in sm:gap-2 sm:px-4 sm:py-1.5 sm:text-sm">
            <Sparkles className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            שירות מקצועי · מחיר הוגן · זמינות מיידית
          </span>

          <h1 className="mt-4 text-3xl font-black leading-tight text-ink-50 animate-fade-up sm:mt-6 sm:text-5xl lg:text-6xl">
            כתובת אחת לכל תיקוני הבית
            <span className="mt-2 block text-xl font-bold text-primary-600 sm:mt-3 sm:text-3xl lg:text-4xl">
              מעבודות שיפוצניק ועד אינסטלציה קלה
            </span>
          </h1>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-200 animate-fade-up [animation-delay:150ms] sm:mt-6 sm:text-lg">
            פתיחת סתימות, החלפת ברזים, תיקון נזילות, הרכבת רהיטים, תליית מדפים ותיקוני צבע —
            הכל באותו בעל מקצוע אמין שמכיר את הבית שלך ומשאיר אותו נקי.
          </p>

          <div className="mt-6 flex flex-col gap-2.5 sm:mt-9 sm:flex-row sm:gap-3 animate-fade-up [animation-delay:300ms]">
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MSG}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-accent-500 px-5 py-3 text-sm font-bold text-white shadow-xl shadow-accent-500/30 transition-all hover:bg-accent-400 hover:shadow-2xl hover:shadow-accent-500/40 sm:gap-2.5 sm:rounded-2xl sm:px-7 sm:py-4 sm:text-base"
            >
              <MessageCircle className="h-4 w-4 sm:h-5 sm:w-5" strokeWidth={2.5} />
              פנייה מהירה ב-WhatsApp
            </a>
            <a
              href={`tel:+${PHONE_DIAL}`}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary-500 px-5 py-3 text-sm font-bold text-white shadow-xl shadow-primary-500/30 transition-all hover:bg-primary-400 sm:gap-2.5 sm:rounded-2xl sm:px-7 sm:py-4 sm:text-base"
            >
              <Phone className="h-4 w-4 sm:h-5 sm:w-5" strokeWidth={2.5} />
              {PHONE_DISPLAY}
            </a>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-ink-300 animate-fade-in [animation-delay:500ms] sm:mt-10 sm:gap-x-6 sm:gap-y-2 sm:text-sm">
            <span className="inline-flex items-center gap-1.5 sm:gap-2">
              <CheckCircle2 className="h-3.5 w-3.5 text-accent-500 sm:h-4 sm:w-4" />
              אחריות על כל עבודה
            </span>
            <span className="inline-flex items-center gap-1.5 sm:gap-2">
              <CheckCircle2 className="h-3.5 w-3.5 text-accent-500 sm:h-4 sm:w-4" />
              הגעה תוך 24 שעות
            </span>
            <span className="inline-flex items-center gap-1.5 sm:gap-2">
              <CheckCircle2 className="h-3.5 w-3.5 text-accent-500 sm:h-4 sm:w-4" />
              הצעת מחיר ללא התחייבות
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

const storyStages = [
  {
    step: '01',
    title: 'התסכול שלא עזב',
    body: 'מאז שאני זוכר את עצמי, הסתכלתי על בעלי המקצוע שהיו באים אליי הביתה. אנשים שהיו אמורים לתקן — ורק הסתכלו מלמעלה. ממהרים. מזלזלים. עבודה חפוזה, חומרים זולים, וההבטחה ש"יהיה בסדר" שלא התקיימה מעולם. בכל פעם מחדש — אותה תחושה כבדה: משהו כאן לא נעשה כמו שצריך. אפשר אחרת. צריך אחרת.',
  },
  {
    step: '02',
    title: 'לקחתי את זה לידיים',
    body: 'אז התחלתי לעבוד בעצמי. לקחתי את הברגים לידיים שלי, ולא שמתי אותם עד שהכל היה מהודק עד הסוף. למדתי מכל נזילה שאטמתי, מכל קיר שטייחתי, מכל ברג שיישרתי למקום. בניתי סטנדרט אחד בלבד — שלא מתפשר על שום פרט, קטן ככל שיהיה. כי הבית שלך ראוי למישהו שלא רק מתקן, אלא מסיים.',
  },
  {
    step: '03',
    title: 'כך נולד "באים לסדר"',
    body: 'בשלב מסוים הבנתי שזה כבר לא רק תיקון — זו שליחות. שהסטנדרט שבניתי לעצמי חסר לעולם שלם של שיפוצים קטנים ותיקוני בית. להביא אמינות שמגיעה בזמן, דיוק שלא מתפשר, ומקצועיות שמכבדת את הבית ואת מי שגר בו. כך נולד "באים לסדר" — לא עוד סתם בעל מקצוע, אלא מישהו שבא, ומשאיר סדר אמיתי.',
  },
];

function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-ink-800 py-12 sm:py-20 lg:py-28">
      <div className="absolute -left-32 top-1/3 h-96 w-96 rounded-full bg-primary-500/10 blur-3xl" />
      <div className="absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-secondary-500/10 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-500/15 px-3 py-1 text-xs font-bold text-primary-300 ring-1 ring-primary-400/30 sm:gap-2 sm:px-4 sm:py-1.5 sm:text-sm">
            <HardHat className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            הסיפור שלי
          </span>
          <h2 className="mt-3 text-2xl font-black text-ink-50 sm:mt-5 sm:text-4xl lg:text-5xl">
            למה "באים לסדר" קיים בכלל
          </h2>
          <p className="mt-3 text-base text-ink-300 sm:mt-4 sm:text-lg">
            הסיפור האישי שמאחורי כל בורג, כל נזילה וכל קיר — והסיבה שהבית שלך בידיים הנכונות.
          </p>
        </div>

        <div className="mx-auto mt-8 max-w-3xl space-y-3 sm:mt-14 sm:space-y-6">
            {storyStages.map((s, i) => (
              <div
                key={s.step}
                className="relative rounded-xl border border-ink-700 bg-ink-800 p-4 transition-all hover:border-primary-400/50 hover:shadow-lg hover:shadow-primary-500/10 animate-fade-up sm:rounded-2xl sm:p-6 lg:p-7"
                style={{ animationDelay: `${i * 120}ms` }}
              >
                <div className="flex items-baseline gap-3 sm:gap-4">
                  <span className="text-2xl font-black text-primary-500/50 sm:text-4xl">{s.step}</span>
                  <h3 className="text-lg font-bold text-ink-50 sm:text-2xl">{s.title}</h3>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-ink-300 sm:mt-3 sm:text-lg">{s.body}</p>
              </div>
            ))}

            <div className="rounded-xl bg-gradient-to-l from-primary-600 to-primary-500 p-5 text-center shadow-2xl shadow-primary-500/20 sm:rounded-2xl sm:p-7 sm:text-right">
              <p className="text-xl font-black text-white sm:text-3xl">
                עם "באים לסדר", הבית שלך בידיים הכי טובות שיש.
              </p>
              <p className="mt-1.5 text-base font-bold text-primary-100 sm:mt-2 sm:text-lg">
                אז מה אתם אומרים — שנביא את הבית שלכם לסדר?
              </p>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MSG}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 rounded-xl bg-ink-50 px-5 py-3 text-sm font-bold text-primary-600 shadow-lg transition-all hover:bg-ink-200 hover:shadow-xl sm:mt-5 sm:gap-2.5 sm:rounded-2xl sm:px-7 sm:py-3.5 sm:text-base"
              >
                <ArrowLeft className="h-4 w-4 sm:h-5 sm:w-5" strokeWidth={2.5} />
                בואו נביא את הבית לסדר
              </a>
            </div>
        </div>

        <div className="mx-auto mt-8 grid max-w-3xl grid-cols-2 gap-2.5 sm:mt-12 sm:gap-4 lg:grid-cols-4">
          {[
            'https://images.pexels.com/photos/5691515/pexels-photo-5691515.jpeg?auto=compress&cs=tinysrgb&w=600',
            'https://images.pexels.com/photos/6419128/pexels-photo-6419128.jpeg?auto=compress&cs=tinysrgb&w=600',
            'https://images.pexels.com/photos/1249611/pexels-photo-1249611.jpeg?auto=compress&cs=tinysrgb&w=600',
            'https://images.pexels.com/photos/4048080/pexels-photo-4048080.jpeg?auto=compress&cs=tinysrgb&w=600',
          ].map((src, i) => (
            <div
              key={src}
              className="group overflow-hidden rounded-2xl shadow-xl shadow-ink-900/15 ring-1 ring-ink-700 animate-fade-up"
              style={{ animationDelay: `${400 + i * 80}ms` }}
            >
              <img
                src={src}
                alt="עבודות בית מלאכה ואינסטלציה"
                className="h-20 w-full object-cover transition-transform duration-500 group-hover:scale-110 sm:h-32"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const plumbingServices = [
  { icon: Droplets, title: 'פתיחת סתימות', desc: 'פתיחת סתימות בכיורים, אסלות, ביוב ופתחי ניקוז — מהיר ויסודי, בלי להרוס צנרת.' },
  { icon: HousePlug, title: 'החלפת ברזים', desc: 'החלפת והתקנת ברזים לכיור, למקלחת ולמטבח, כולל אטימה מקצועית למניעת נזילות.' },
  { icon: Wrench, title: 'תיקון נזילות קלות', desc: 'איתור ותיקון נזילות בברזים, מתחת לכיור ובחיבורי צנרת, לפני שהופכות לבעיה גדולה.' },
  { icon: ShowerHead, title: 'התקנת סניטרי', desc: 'התקנת כיורים, אסלות, בידה ומתקני רחצה — חיבור נכון, יציב ומסודר עם אטימה מלאה.' },
];

const handymanServices = [
  { icon: Frame, title: 'תליית מדפים וטלוויזיות', desc: 'תליית מדפים, טלוויזיות, תמונות ומתקנים על כל סוגי הקירות — יציב, מדויק ובלי סדקים.' },
  { icon: ToolCase, title: 'הרכבת רהיטים', desc: 'הרכבת רהיטי איקאה, מטבחים, ארונות ופריטים מודולריים — לפי ההוראות עד לתוצאה מסודרת.' },
  { icon: PaintRoller, title: 'תיקוני צבע וטיח', desc: 'תיקון סדקים, החלפת טיח רטוב, מריחת שפכטל וצביעה נקייה — מחזירים לקיר מראה חדש.' },
  { icon: Hammer, title: 'תחזוקת הבית', desc: 'תיקונים קטנים סביב הבית, סגירת פינות, הדק דלתות וכל מה שדורש יד מקצועית.' },
];

function ServiceIconBox({ icon: Icon, tone }: { icon: React.ElementType; tone: 'plumbing' | 'handyman' }) {
  const toneCls =
    tone === 'plumbing'
      ? 'bg-secondary-500 text-white shadow-secondary-500/30'
      : 'bg-primary-500 text-white shadow-primary-500/30';
  return (
    <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${toneCls} shadow-lg transition-transform group-hover:scale-110`}>
      <Icon className="h-5 w-5" strokeWidth={2.4} />
    </div>
  );
}

function PlumbingCard({ icon, title, desc, index }: { icon: React.ElementType; title: string; desc: string; index: number }) {
  return (
    <div
      className="group relative overflow-hidden rounded-xl border border-secondary-700 bg-gradient-to-br from-secondary-500/10 to-ink-800 p-4 transition-all hover:-translate-y-1 hover:border-secondary-400 hover:shadow-xl hover:shadow-secondary-500/20 animate-fade-up sm:rounded-2xl sm:p-6"
      style={{ animationDelay: `${index * 80}ms` }}
    >
      <div className="absolute -left-6 -top-6 h-20 w-20 rounded-full bg-secondary-500/20 blur-2xl transition-all group-hover:bg-secondary-400/30" />
      <div className="relative flex items-center gap-3">
        <ServiceIconBox icon={icon} tone="plumbing" />
        <span className="relative flex h-3 w-3">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-secondary-300 opacity-60" />
          <span className="relative inline-flex h-3 w-3 rounded-full bg-secondary-400" />
        </span>
      </div>
      <h4 className="relative mt-3 text-base font-bold text-secondary-300 sm:mt-4 sm:text-lg">{title}</h4>
      <p className="relative mt-1.5 text-xs leading-relaxed text-ink-300 sm:mt-2 sm:text-sm">{desc}</p>
    </div>
  );
}

function HandymanCard({ icon, title, desc, index }: { icon: React.ElementType; title: string; desc: string; index: number }) {
  return (
    <div
      className="group relative overflow-hidden rounded-xl border border-primary-700 bg-gradient-to-br from-primary-500/10 to-ink-800 p-4 transition-all hover:-translate-y-1 hover:border-primary-400 hover:shadow-xl hover:shadow-primary-500/20 animate-fade-up sm:rounded-2xl sm:p-6"
      style={{ animationDelay: `${index * 80}ms` }}
    >
      <div className="absolute -left-6 -top-6 h-20 w-20 rounded-full bg-primary-500/20 blur-2xl transition-all group-hover:bg-primary-400/30" />
      <div className="relative">
        <ServiceIconBox icon={icon} tone="handyman" />
      </div>
      <h4 className="relative mt-3 text-base font-bold text-primary-300 sm:mt-4 sm:text-lg">{title}</h4>
      <p className="relative mt-1.5 text-xs leading-relaxed text-ink-300 sm:mt-2 sm:text-sm">{desc}</p>
    </div>
  );
}

function Services() {
  return (
    <section id="services" className="bg-ink-900 py-12 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-500/15 px-3 py-1 text-xs font-bold text-primary-300 ring-1 ring-primary-400/30 sm:gap-2 sm:px-4 sm:py-1.5 sm:text-sm">
            <Wrench className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            תחומי שירות
          </span>
          <h2 className="mt-3 text-2xl font-black text-ink-50 sm:mt-5 sm:text-4xl lg:text-5xl">
            שני תחומים, אותו בעל מקצוע
          </h2>
          <p className="mt-3 text-base text-ink-300 sm:mt-4 sm:text-lg">
            חיסכת לעצמך את הצורך לחפש שני אנשים שונים — אינסטלטור לצד שיפוצניק, הכל תחת קורת גג אחת.
          </p>
        </div>

        <div className="mt-8 grid gap-4 sm:mt-14 sm:gap-8 lg:grid-cols-2">
          <div className="relative overflow-hidden rounded-2xl border border-secondary-800 bg-gradient-to-br from-secondary-500/10 to-ink-800 p-5 shadow-xl shadow-secondary-500/10 sm:rounded-3xl sm:p-7 lg:p-9">
            <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-secondary-500/20 blur-3xl" />
            <div className="relative mb-5 flex items-center gap-3 sm:mb-7 sm:gap-4">
              <div className="relative flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-secondary-400 to-secondary-600 text-white shadow-lg shadow-secondary-500/40 sm:h-14 sm:w-14 sm:rounded-2xl">
                <Droplets className="h-5 w-5 sm:h-7 sm:w-7" strokeWidth={2.2} />
                <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-secondary-300 ring-2 ring-white">
                  <span className="block h-1.5 w-1.5 animate-drip rounded-full bg-secondary-100" />
                </span>
              </div>
              <div>
                <h3 className="text-xl font-black text-secondary-300 sm:text-2xl">אינסטלציה קלה</h3>
                <p className="mt-0.5 text-xs text-secondary-400 sm:mt-1 sm:text-sm">פתרונות מים וצנרת לבית הפרטי</p>
              </div>
            </div>
            <div className="relative mb-4 overflow-hidden rounded-lg ring-1 ring-secondary-800 sm:mb-6 sm:rounded-xl">
              <img
                src="https://images.pexels.com/photos/6419128/pexels-photo-6419128.jpeg?auto=compress&cs=tinysrgb&w=900"
                alt="ידי אינסטלטור מתקינות צנרת"
                className="h-24 w-full object-cover sm:h-32"
              />
            </div>
            <div className="relative grid gap-3 sm:grid-cols-2 sm:gap-4">
              {plumbingServices.map((s, i) => (
                <PlumbingCard key={s.title} icon={s.icon} title={s.title} desc={s.desc} index={i} />
              ))}
            </div>
          </div>

          <div className="relative overflow-hidden rounded-2xl border border-primary-800 bg-gradient-to-br from-primary-500/10 to-ink-800 p-5 shadow-xl shadow-primary-500/10 sm:rounded-3xl sm:p-7 lg:p-9">
            <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-primary-500/20 blur-3xl" />
            <div className="relative mb-5 flex items-center gap-3 sm:mb-7 sm:gap-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-primary-400 to-primary-600 text-white shadow-lg shadow-primary-500/40 sm:h-14 sm:w-14 sm:rounded-2xl">
                <Hammer className="h-5 w-5 sm:h-7 sm:w-7" strokeWidth={2.2} />
              </div>
              <div>
                <h3 className="text-xl font-black text-primary-300 sm:text-2xl">שירותי שיפוצניק כלליים</h3>
                <p className="mt-0.5 text-xs text-primary-400 sm:mt-1 sm:text-sm">כל העבודות הקטנות שמצטברות בבית</p>
              </div>
            </div>
            <div className="relative mb-4 overflow-hidden rounded-lg ring-1 ring-primary-800 sm:mb-6 sm:rounded-xl">
              <img
                src="https://images.pexels.com/photos/1249611/pexels-photo-1249611.jpeg?auto=compress&cs=tinysrgb&w=900"
                alt="מקדחה חשמלית על רצפת עץ"
                className="h-24 w-full object-cover sm:h-32"
              />
            </div>
            <div className="relative grid gap-3 sm:grid-cols-2 sm:gap-4">
              {handymanServices.map((s, i) => (
                <HandymanCard key={s.title} icon={s.icon} title={s.title} desc={s.desc} index={i + 4} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const reasons = [
  {
    icon: Clock,
    title: 'זמינות גבוהה',
    desc: 'עונה לכל פנייה, מגיע תוך 24 שעות במקרים דחופים, ומתאם מראש לפי הלו"ז שלך — לא הפוך.',
  },
  {
    icon: ShieldCheck,
    title: 'אמינות ושקיפות',
    desc: 'הצעת מחיר מפורטת לפני תחילת העבודה, ללא הפתעות. עומד בזמנים ובמחיר שהוסכם עליו.',
  },
  {
    icon: ThumbsUp,
    title: 'מקצועיות וניסיון',
    desc: 'ניסיון רב בעבודות בית מלאכה ואינסטלציה, כלים מתאימים לכל משימה, וידע שחוסך נזקים יקרים.',
  },
  {
    icon: Sparkles,
    title: 'עבודה נקייה',
    desc: 'מכבד את הבית שלך: מכסה רצפות, מנקה בסיום, ומשאיר את השטח מסודר כאילו לא הייתי שם.',
  },
];

function WhyChooseMe() {
  return (
    <section id="why" className="relative overflow-hidden bg-ink-800 py-12 sm:py-20 lg:py-28">
      <div className="absolute inset-0 opacity-10">
        <img
          src="https://images.pexels.com/photos/4792495/pexels-photo-4792495.jpeg?auto=compress&cs=tinysrgb&w=1920"
          alt=""
          className="h-full w-full object-cover"
        />
      </div>
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-500/15 px-3 py-1 text-xs font-bold text-primary-300 ring-1 ring-primary-400/30 sm:gap-2 sm:px-4 sm:py-1.5 sm:text-sm">
            <ThumbsUp className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            למה לבחור בי
          </span>
          <h2 className="mt-3 text-2xl font-black text-ink-50 sm:mt-5 sm:text-4xl lg:text-5xl">
            הבית שלך ראוי לאדם הנכון
          </h2>
          <p className="mt-3 text-base text-ink-300 sm:mt-4 sm:text-lg">
            לא עוד "יהיה בסדר" ולא עוד המתנה לבעל מקצוע שלא מגיע. כאן מקבלים שירות הוגן, מסודר ואמין.
          </p>
        </div>

        <div className="mt-8 grid gap-3 sm:mt-14 sm:gap-6 lg:grid-cols-4">
          {reasons.map((r, i) => (
            <div
              key={r.title}
              className="group rounded-xl border border-ink-700 bg-ink-800 p-4 transition-all hover:border-primary-400/60 hover:bg-ink-700 hover:shadow-lg hover:shadow-primary-500/10 animate-fade-up sm:rounded-2xl sm:p-7"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-primary-500 text-white shadow-lg shadow-primary-500/30 transition-transform group-hover:scale-110 sm:mb-5 sm:h-12 sm:w-12 sm:rounded-xl">
                <r.icon className="h-5 w-5 sm:h-6 sm:w-6" strokeWidth={2.2} />
              </div>
              <h3 className="text-base font-bold text-ink-50 sm:text-lg">{r.title}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-ink-300 sm:mt-2.5 sm:text-sm">{r.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-col items-center gap-3 rounded-2xl bg-gradient-to-l from-primary-600 to-primary-500 p-5 text-center shadow-2xl shadow-primary-500/20 sm:mt-14 sm:gap-4 sm:rounded-3xl sm:p-8 sm:flex-row sm:justify-between sm:text-right">
          <div>
            <p className="text-lg font-bold text-white sm:text-xl">מוכנים להתחיל? הצעד הראשון עליי.</p>
            <p className="mt-1 text-sm text-primary-100 sm:mt-1.5">שלחו הודעה ותקבלו הצעת מחיר מהירה, ללא התחייבות.</p>
          </div>
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MSG}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-ink-50 px-5 py-3 text-sm font-bold text-primary-600 shadow-lg transition-all hover:bg-ink-200 hover:shadow-xl sm:gap-2.5 sm:rounded-2xl sm:px-7 sm:py-4 sm:text-base"
          >
            <MessageCircle className="h-4 w-4 sm:h-5 sm:w-5" strokeWidth={2.5} />
            בואו נדבר
          </a>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: '', phone: '', service: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = encodeURIComponent(
      `שלום, אני ${form.name}.\nטלפון: ${form.phone}\nנושא: ${form.service}\n${form.message}`
    );
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`, '_blank');
    setSent(true);
    setTimeout(() => setSent(false), 5000);
    setForm({ name: '', phone: '', service: '', message: '' });
  };

  const fieldCls =
    'w-full rounded-lg border border-ink-600 bg-ink-900 px-3 py-2.5 text-sm text-ink-100 placeholder:text-ink-300 transition-colors focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-400/30 sm:rounded-xl sm:px-4 sm:py-3';

  return (
    <section id="contact" className="bg-ink-900 py-12 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 sm:gap-10 lg:grid-cols-2 lg:gap-14">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-500/15 px-3 py-1 text-xs font-bold text-accent-300 ring-1 ring-accent-400/30 sm:gap-2 sm:px-4 sm:py-1.5 sm:text-sm">
              <Mail className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              צרו קשר
            </span>
            <h2 className="mt-3 text-2xl font-black text-ink-50 sm:mt-5 sm:text-4xl lg:text-5xl">
              בואו נדבר על מה שצריך
            </h2>
            <p className="mt-3 max-w-md text-base text-ink-300 sm:mt-4 sm:text-lg">
              מלאו את הטופס או צרו קשר ישירות — אחזור אליכם בהקדם עם הצעת מחיר ותיאום ביקור.
            </p>

            <div className="mt-6 space-y-3 sm:mt-9 sm:space-y-4">
              <a
                href={`tel:+${PHONE_DIAL}`}
                className="group flex items-center gap-3 rounded-xl border border-ink-700 bg-ink-800 p-3.5 transition-all hover:border-primary-400/60 hover:shadow-lg hover:shadow-primary-500/10 sm:gap-4 sm:rounded-2xl sm:p-5"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-500 text-white shadow-lg shadow-primary-500/30 transition-transform group-hover:scale-110 sm:h-12 sm:w-12 sm:rounded-xl">
                  <Phone className="h-4 w-4 sm:h-5 sm:w-5" strokeWidth={2.4} />
                </div>
                <div>
                  <p className="text-xs text-ink-300 sm:text-sm">טלפון</p>
                  <p className="text-base font-bold text-ink-50 sm:text-lg" dir="ltr">{PHONE_DISPLAY}</p>
                </div>
              </a>

              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MSG}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3 rounded-xl border border-ink-700 bg-ink-800 p-3.5 transition-all hover:border-accent-400/60 hover:shadow-lg hover:shadow-accent-500/10 sm:gap-4 sm:rounded-2xl sm:p-5"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent-500 text-white shadow-lg shadow-accent-500/30 transition-transform group-hover:scale-110 sm:h-12 sm:w-12 sm:rounded-xl">
                  <MessageCircle className="h-4 w-4 sm:h-5 sm:w-5" strokeWidth={2.4} />
                </div>
                <div>
                  <p className="text-xs text-ink-300 sm:text-sm">WhatsApp</p>
                  <p className="text-base font-bold text-ink-50 sm:text-lg">שלחו הודעה עכשיו</p>
                </div>
              </a>

              <div className="flex items-center gap-3 rounded-xl border border-ink-700 bg-ink-800 p-3.5 sm:gap-4 sm:rounded-2xl sm:p-5">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary-500 text-white shadow-lg shadow-secondary-500/30 sm:h-12 sm:w-12 sm:rounded-xl">
                  <MapPin className="h-4 w-4 sm:h-5 sm:w-5" strokeWidth={2.4} />
                </div>
                <div>
                  <p className="text-xs text-ink-300 sm:text-sm">אזור שירות</p>
                  <p className="text-base font-bold text-ink-50 sm:text-lg">הצפון · מחיפה ועד הגליל</p>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-ink-700 bg-ink-800 p-5 shadow-xl shadow-ink-900/10 sm:rounded-3xl sm:p-7 lg:p-9">
            <h3 className="text-lg font-bold text-ink-50 sm:text-xl">טופס הצעת מחיר מהירה</h3>
            <p className="mt-1 text-xs text-ink-300 sm:mt-1.5 sm:text-sm">מלאו את הפרטים וההודעה תועבר ישירות ל-WhatsApp.</p>

            <form onSubmit={handleSubmit} className="mt-5 space-y-3 sm:mt-6 sm:space-y-4">
              <div>
                <label className="mb-1 block text-xs font-bold text-ink-200 sm:mb-1.5 sm:text-sm">שם מלא</label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className={fieldCls}
                  placeholder="ישראל ישראלי"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold text-ink-200 sm:mb-1.5 sm:text-sm">טלפון</label>
                <input
                  type="tel"
                  required
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className={fieldCls}
                  placeholder="050-123-4567"
                  dir="ltr"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold text-ink-200 sm:mb-1.5 sm:text-sm">סוג שירות</label>
                <select
                  required
                  value={form.service}
                  onChange={(e) => setForm({ ...form, service: e.target.value })}
                  className={fieldCls}
                >
                  <option value="" disabled>בחרו תחום...</option>
                  <option>אינסטלציה קלה</option>
                  <option>שירותי שיפוצניק</option>
                  <option>אחר / לא בטור</option>
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold text-ink-200 sm:mb-1.5 sm:text-sm">תיאור העבודה</label>
                <textarea
                  required
                  rows={3}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className={`${fieldCls} resize-none`}
                  placeholder="תארו בקצרה את העבודה הנדרשת..."
                />
              </div>
              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-accent-500 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-accent-500/30 transition-all hover:bg-accent-400 hover:shadow-xl sm:gap-2.5 sm:rounded-xl sm:px-6 sm:py-4 sm:text-base"
              >
                <MessageCircle className="h-4 w-4 sm:h-5 sm:w-5" strokeWidth={2.5} />
                שלח פנייה
              </button>
              {sent && (
                <p className="flex items-center justify-center gap-2 rounded-xl bg-accent-500/15 py-3 text-sm font-bold text-accent-300 animate-fade-in">
                  <CheckCircle2 className="h-4 w-4" />
                  ההודעה נשלחה! אחזור אליכם בהקדם.
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-ink-900 py-8 sm:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary-500 text-white">
              <Hammer className="h-4 w-4" strokeWidth={2.5} />
            </div>
            <div className="leading-tight">
              <p className="font-black text-primary-400">באים לסדר</p>
              <p className="text-xs text-ink-300">פתרונות בית מלאכה ואינסטלציה קלה</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <a
              href={`tel:+${PHONE_DIAL}`}
              className="inline-flex items-center gap-2 rounded-xl bg-ink-700 px-4 py-2.5 text-sm font-bold text-ink-100 ring-1 ring-ink-600 transition-colors hover:bg-ink-600"
            >
              <Phone className="h-4 w-4" />
              <span dir="ltr">{PHONE_DISPLAY}</span>
            </a>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MSG}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-accent-500 px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-accent-400"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp
            </a>
          </div>
        </div>
        <div className="mt-6 border-t border-ink-700 pt-4 text-center text-xs text-ink-300 sm:mt-8 sm:pt-6">
          © {new Date().getFullYear()} באים לסדר — כל הזכויות שמורות. שירות בית מלאכה ואינסטלציה קלה.
        </div>
      </div>
    </footer>
  );
}

function FloatingWhatsApp() {
  return (
    <a
      href={`https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MSG}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-4 left-4 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-accent-500 text-white shadow-2xl shadow-accent-500/40 transition-all hover:scale-110 hover:bg-accent-400 sm:bottom-5 sm:left-5 sm:h-14 sm:w-14"
      aria-label="WhatsApp"
    >
      <MessageCircle className="h-6 w-6 sm:h-7 sm:w-7" strokeWidth={2.4} />
      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-400 opacity-40" />
    </a>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-ink-900 text-ink-100">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <WhyChooseMe />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
