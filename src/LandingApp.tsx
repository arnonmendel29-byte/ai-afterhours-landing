import {
  botVsHuman,
  faqSection,
  faqs,
  homeIntro,
  howToStart,
  integrations,
  problemDetails,
  productFlow,
  techDetails,
  whoFits,
} from './content';
import { SiteHeader } from './SiteHeader';
import { HomeProductsSection } from './HomeProductsSection';
import { Reveal } from './Reveal';
import { SiteLeadCtas, WhatsAppLeadButton } from './SiteLeadCtas';
import { BrandLogo } from './BrandLogo';
import GradientText from './GradientText';
import { siteConfig } from './siteConfig';
import { applyDocumentMeta } from './seo/documentMeta';
import { buildHomeJsonLd, getSeoPage } from './seo/pages';
import { FlashTryDialog } from './FlashTryDialog';
import { LeadDemoFormSection } from './LeadDemoFormSection';
import { isLeadFormHash, scrollToLeadForm, scrollToLeadFormWhenReady } from './leadForm';
import { LivePhone } from './LivePhone';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import './home-premium.css';

const PIPELINE = ['שיחה', 'סינון', 'ליד', 'חיבור', 'מכירה'];

function LiveCallSection() {
  return (
    <section className="section live-call" id="benefits" aria-labelledby="live-call-title">
      <div className="container live-call__grid">
        <Reveal className="section-copy live-call__copy">
          <p className="eyebrow">יתרונות</p>
          <h2 id="live-call-title">
            מה בוט השיחות עושה בשביל <span className="text-highlight">צוות המכירות</span>
          </h2>
          <p>חמישה עמודי תווך של קוליד — משיחה ראשונה ועד ליד מוכן למכירה.</p>
          <div className="lc-pipeline">
            <span className="lc-track" aria-hidden="true">
              <span className="lc-runner" />
            </span>
            <ol className="lc-list">
              {PIPELINE.map((word, index) => (
                <li key={word} style={{ '--n': index } as CSSProperties}>
                  <span className="lc-node" aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="lc-word">{word}</span>
                </li>
              ))}
            </ol>
          </div>
        </Reveal>
        <Reveal className="live-call__visual" delay>
          <LivePhone />
        </Reveal>
      </div>
    </section>
  );
}

export default function LandingApp() {
  useEffect(() => {
    applyDocumentMeta({
      page: getSeoPage('/'),
      jsonLd: buildHomeJsonLd(),
    });
  }, []);

  useEffect(() => {
    const cancelReadyScroll = scrollToLeadFormWhenReady();
    const onHashChange = () => {
      if (isLeadFormHash()) {
        scrollToLeadForm();
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => {
      cancelReadyScroll();
      window.removeEventListener('hashchange', onHashChange);
    };
  }, []);

  return (
    <div className="site-shell">
      <a className="skip-link" href="#main-content">
        דילוג לתוכן הראשי
      </a>
      <div className="hero-stage">
        <div className="hero-card">
          <svg className="hero-blob" viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <linearGradient id="hero-blob-fill" x1="0" y1="0" x2="0" y2="1" gradientUnits="objectBoundingBox">
                <stop offset="0%" stopColor="#9333EA" />
                <stop offset="55%" stopColor="#9333EA" />
                <stop offset="70%" stopColor="#9333EA" stopOpacity="0.75" />
                <stop offset="82%" stopColor="#9333EA" stopOpacity="0.35" />
                <stop offset="92%" stopColor="#9333EA" stopOpacity="0.1" />
                <stop offset="100%" stopColor="#9333EA" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              fill="url(#hero-blob-fill)"
              d="M1000 0v1000H470C640 980 580 820 710 700c130-120 40-170 160-280C980 300 920 90 1000 0Z"
            />
          </svg>
          <SiteHeader home currentPath="/" />
          <Hero />
        </div>
      </div>
      <main id="main-content" className="home-main" tabIndex={-1}>
        <HomeIntro />
        <div className="grid-band">
          <Problem />
          <ProductDemo />
        </div>
        <LiveCallSection />
        <WhoFitsSection />
        <HomeProductsSection />
        <BotVsHumanSection />
        <Integrations />
        <HowToStartSection />
        <PricingPreview />
        <FaqSection />
        <FinalCta />
      </main>
      <Footer />
    </div>
  );
}

function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="hero-layout">
        <div className="hero-phones">
          <picture>
            <source
              media="(max-width: 767px)"
              srcSet="/hero-robot-mobile.webp"
              type="image/webp"
            />
            <source srcSet="/hero-robot.webp" type="image/webp" />
            <img
              className="hero-robot"
              src="/hero-robot.png"
              alt="איור של בוט שיחות AI של קוליד"
              width={520}
              height={496}
              decoding="sync"
              fetchPriority="high"
            />
          </picture>
        </div>
        <div className="hero-copy">
          <h1 id="hero-title">
            הבוט הקולי שהופך{' '}
            <br />
            <GradientText
              className="hero-accent"
              colors={['#5227FF', '#FF9FFC', '#B497CF']}
              animationSpeed={8}
              variant="linear"
              glow={0}
            >
              לידים ללקוחות
            </GradientText>
          </h1>
          <p className="hero-lede">
            בוט שיחות מבוסס AI שמתקשר ללידים שלך, מנהל איתם שיחה טבעית
            ומעביר לצוות המכירות רק את מי שבאמת מתעניין.
          </p>
          <SiteLeadCtas className="hero-actions" formHref="#demo-form" />
        </div>
      </div>
    </section>
  );
}

function Problem() {
  return (
    <section className="section problem" aria-labelledby="problem-title">
      <div className="container split-grid">
        <Reveal className="section-copy">
          <p className="eyebrow">הבעיה</p>
          <h2 id="problem-title">
            צוות המכירות מבזבז זמן על{' '}
            <span className="text-highlight">לידים קרים</span>.
          </h2>
          {problemDetails.map((text) => (
            <p key={text}>{text}</p>
          ))}
        </Reveal>
        <Reveal className="problem-console" delay>
          <ol className="pc-steps" aria-label="איך זמן מכירה מתבזבז">
            {['ליד נכנס בלי סינון', 'שיחה עם מי שלא בשל', 'הזמן של הצוות מתבזבז'].map(
              (label, index) => (
                <li className={`pc-step pc-step--${index + 1}`} key={label}>
                  <span className="pc-idx" aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="pc-text">{label}</span>
                  <span className="pc-signal" aria-hidden="true" />
                </li>
              ),
            )}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}

function ProductDemo() {
  const trackRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<Array<HTMLLIElement | null>>([]);
  const activeRef = useRef(0);
  const rafRef = useRef(0);
  const inViewRef = useRef(false);

  const applyActiveClasses = (nextActive: number) => {
    if (nextActive === activeRef.current) return;
    activeRef.current = nextActive;
    itemRefs.current.forEach((item, index) => {
      if (!item) return;
      item.classList.toggle('is-active', index < nextActive);
      item.classList.toggle('is-current', nextActive > 0 && index === nextActive - 1);
    });
  };

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    let lastPainted = '';
    const paintProgress = (value: number) => {
      const next = value.toFixed(4);
      if (next === lastPainted) return;
      lastPainted = next;
      trackRef.current?.style.setProperty('--progress', next);
    };

    const syncTimelinePainted = () => {
      const node = trackRef.current;
      if (!node || !inViewRef.current) return;

      if (reducedMotion.matches) {
        paintProgress(1);
        applyActiveClasses(productFlow.length);
        return;
      }

      const rect = node.getBoundingClientRect();
      const trigger = window.innerHeight * 0.68;
      const nextProgress = Math.min(
        1,
        Math.max(0, (trigger - rect.top) / Math.max(rect.height, 1)),
      );
      paintProgress(nextProgress);

      const steps = productFlow.length;
      const nextActive = Math.min(
        steps,
        Math.max(0, Math.floor(nextProgress * steps + 0.08)),
      );
      applyActiveClasses(nextActive);
    };

    const scheduleSync = () => {
      if (!inViewRef.current) return;
      cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(syncTimelinePainted);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        inViewRef.current = entry.isIntersecting;
        if (entry.isIntersecting) scheduleSync();
      },
      { rootMargin: '120px 0px', threshold: 0 },
    );
    observer.observe(track);

    window.addEventListener('scroll', scheduleSync, { passive: true });
    window.addEventListener('resize', scheduleSync);
    reducedMotion.addEventListener('change', scheduleSync);
    scheduleSync();

    return () => {
      inViewRef.current = false;
      cancelAnimationFrame(rafRef.current);
      observer.disconnect();
      window.removeEventListener('scroll', scheduleSync);
      window.removeEventListener('resize', scheduleSync);
      reducedMotion.removeEventListener('change', scheduleSync);
    };
  }, []);

  return (
    <section className="section" id="product-demo" aria-labelledby="demo-title">
      <div className="container">
        <Reveal className="section-heading">
          <p className="eyebrow">הבוט בפעולה</p>
          <h2 id="demo-title">
            כך שיחה הופכת <span className="text-highlight">לליד רלוונטי</span>
          </h2>
          <p>
            בוט שיחות AI פותח שיחה, שואל, מזהה התעניינות ומעביר לצוות המכירות רק
            את מי שרלוונטי.
          </p>
        </Reveal>
        <div
          className="timeline"
          ref={trackRef}
          style={{ '--progress': 0 } as CSSProperties}
        >
          <div className="timeline-track" aria-hidden="true">
            <div className="timeline-track-fill" />
          </div>
          <ol className="timeline-list">
            {productFlow.map((step, index) => {
              const side = index % 2 === 0 ? 'right' : 'left';
              return (
                <li
                  className={`timeline-item timeline-item--${side}`}
                  key={step.title}
                  ref={(node) => {
                    itemRefs.current[index] = node;
                  }}
                >
                  <article className="timeline-card">
                    <h3>{step.title}</h3>
                    <p>{step.body}</p>
                  </article>
                  <div className="timeline-marker">
                    <span className="timeline-step">{step.eyebrow}</span>
                    <span className="timeline-dot" />
                  </div>
                </li>
              );
            })}
          </ol>
          <div className="timeline-cta">
            <WhatsAppLeadButton>דברו איתנו בוואטסאפ</WhatsAppLeadButton>
          </div>
        </div>
      </div>
    </section>
  );
}

/** גבהי עמודות לגל הקול הדקורטיבי (קבוע, כדי שה-prerender וה-client יהיו זהים) */
const WAVE_BARS = [
  28, 46, 64, 40, 82, 58, 96, 70, 44, 88, 62, 100, 74, 50, 92, 66, 38, 80, 56, 94, 68, 42, 76, 54,
  34, 60, 30, 22,
];

function Integrations() {
  return (
    <section className="section integrations" id="integrations" aria-labelledby="integrations-title">
      <div className="container split-grid">
        <Reveal className="section-copy">
          <p className="eyebrow">הטכנולוגיה</p>
          <h2 id="integrations-title">
            הטכנולוגיה שמאחורי <span className="text-highlight">השיחות</span>
          </h2>
          <p>
            פלטפורמת קוליד משתמשת בטכנולוגיית AI מתקדמת לניהול שיחות טבעיות, זיהוי
            הזדמנויות עסקיות וסינון לידים איכותיים.
          </p>
          {techDetails.map((text) => (
            <p key={text}>{text}</p>
          ))}
        </Reveal>
        <Reveal className="tech-panel" delay>
          <div className="tech-wave" aria-hidden="true">
            {WAVE_BARS.map((height, index) => (
              <i key={index} style={{ '--i': index, '--h': `${height}%` } as CSSProperties} />
            ))}
          </div>
          <ul className="tech-grid" aria-label="מערכות נתמכות">
            {integrations.map((name, index) => (
              <li key={name}>
                <span className="tech-idx" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span>{name}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

function HomeIntro() {
  return (
    <section className="section compact home-intro" id="about-kolid" aria-labelledby="intro-title">
      <Reveal className="container section-heading">
        <h2 id="intro-title">{homeIntro.title}</h2>
        {homeIntro.paragraphs.map((text) => (
          <p key={text}>{text}</p>
        ))}
      </Reveal>
    </section>
  );
}

function WhoFitsSection() {
  return (
    <section className="section" id="who-fits" aria-labelledby="who-fits-title">
      <div className="container">
        <Reveal className="hp-head">
          <p className="eyebrow">{whoFits.eyebrow}</p>
          <h2 id="who-fits-title">{whoFits.title}</h2>
          <p>{whoFits.subtitle}</p>
        </Reveal>
        <div className="hp-grid">
          <Reveal as="article" className="hp-card">
            <h3>{whoFits.fitTitle}</h3>
            <ul className="hp-points">
              {whoFits.fitPoints.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </Reveal>
          <Reveal as="article" className="hp-card" delay>
            <h3>{whoFits.notYetTitle}</h3>
            {whoFits.notYetParagraphs.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function BotVsHumanSection() {
  return (
    <section className="section" id="bot-vs-human" aria-labelledby="bot-vs-human-title">
      <div className="container">
        <Reveal className="hp-head">
          <p className="eyebrow">{botVsHuman.eyebrow}</p>
          <h2 id="bot-vs-human-title">{botVsHuman.title}</h2>
          <p>{botVsHuman.subtitle}</p>
        </Reveal>
        <div className="hp-grid">
          {[botVsHuman.bot, botVsHuman.human].map((column, index) => (
            <Reveal as="article" className="hp-card" key={column.title} delay={index > 0}>
              <h3>{column.title}</h3>
              <ul className="hp-points">
                {column.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function HowToStartSection() {
  return (
    <section className="section how-to-start" id="how-to-start" aria-labelledby="how-to-start-title">
      <div className="container split-grid">
        <Reveal className="section-copy">
          <p className="eyebrow">{howToStart.eyebrow}</p>
          <h2 id="how-to-start-title">{howToStart.title}</h2>
          {howToStart.paragraphs.map((text) => (
            <p key={text}>{text}</p>
          ))}
        </Reveal>
        <Reveal className="tech-panel" delay>
          <ol className="tech-grid" aria-label="שלבי ההתחלה">
            {howToStart.steps.map((step, index) => (
              <li key={step}>
                <span className="tech-idx" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}

function PricingPreview() {
  const [tryOpen, setTryOpen] = useState(false);

  return (
    <section
      className="section compact section-surface-purple pricing-section"
      id="pricing"
      aria-labelledby="pricing-title"
    >
      <Reveal className="container pricing-panel">
        <div>
          <h2 id="pricing-title">רוצים לראות איך הבוט עובד אצלכם?</h2>
          <p>
            המודל המסחרי יוצג בהדגמה, אחרי שנבין את תהליך המכירה ואת כמות הלידים.
          </p>
        </div>
        <SiteLeadCtas
          className="pricing-lead-ctas site-lead-ctas--flash-promo"
          formHref="#demo-form"
          layout="flash-try-and-form"
          onFlashTry={() => setTryOpen(true)}
        />
      </Reveal>
      <FlashTryDialog open={tryOpen} onClose={() => setTryOpen(false)} />
    </section>
  );
}

function FaqSection() {
  return (
    <section className="section faq-section" id="faq" aria-labelledby="faq-title">
      <div className="container">
        <Reveal className="section-heading">
          <p className="eyebrow">{faqSection.eyebrow}</p>
          <h2 id="faq-title">{faqSection.title}</h2>
        </Reveal>
        <div className="faq-list faq-list-standalone">
          {faqs.map((item, index) => (
            <Reveal as="details" className="faq-item" key={item.question}>
              <summary>
                <span className="faq-idx" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="faq-q">{item.question}</span>
                <span className="faq-icon" aria-hidden="true" />
              </summary>
              <p>{item.answer}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section className="section final-cta" id="demo-form" aria-labelledby="final-title">
      <div className="container final-grid">
        <LeadDemoFormSection />
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer home-footer">
      <Reveal className="container footer-inner" variant="fade">
        <div className="footer-brand">
          <BrandLogo href="#top" compact />
          <p className="footer-tagline">
            בוט שיחות AI שמנהל את השיחה הראשונה עם הלידים ומעביר לצוות המכירות רק את מי שרלוונטי.
          </p>
        </div>
        <nav className="footer-links" aria-label="קישורים בתחתית העמוד">
          <a href="#solutions">הפתרונות</a>
          <a href="/lead-warming/">תגובה מיידית — Kolid Flash</a>
          <a href="/outbound-call-bot/">שיחות יזומות — Kolid Spark</a>
          <a href="/ai-call-bots/">מדריך בוטי שיחות AI</a>
          <a href="/blog/">בלוג</a>
          <a href="/blog/ai-phone-sales-agent/">נציג מכירות AI</a>
          <a href="/blog/voice-bot-cost/">כמה עולה בוט קולי</a>
          <a href="/about/">אודות</a>
          <a href="#faq">שאלות</a>
          <a href="#demo-form">יצירת קשר</a>
          <a href="/privacy-policy/">מדיניות פרטיות</a>
          <a href="/accessibility/">הצהרת נגישות</a>
          <a href="/cookie-policy/">מידע על עוגיות</a>
        </nav>
        <p className="footer-legal">
          © {new Date().getFullYear()} {siteConfig.brandName}. כל הזכויות שמורות.{' '}
          <a href={`tel:${siteConfig.contact.phoneE164}`}>{siteConfig.contact.phoneDisplay}</a>.
        </p>
      </Reveal>
    </footer>
  );
}

