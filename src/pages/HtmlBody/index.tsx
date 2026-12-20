import { type CSSProperties, useEffect, useState } from "react";
import heroImage from "../../assests/hero-img.jpeg";
import strengthFloorImage from "../../assests/strengthfloor.jpeg";
import coachImage from "../../assests/coach-img.jpeg";
import gymImage from "../../assests/gym-bag.jpeg";

const programs = [
  {
    number: "01",
    title: "Strength floor",
    label: "TRAIN YOUR WAY",
    description:
      "A fully equipped floor, thoughtful programming, and room to focus. Bring your own plan or ask a coach where to start.",
    image: strengthFloorImage,
    alt: "A quiet, fully equipped strength training floor",
  },
  {
    number: "02",
    title: "Coached blocks",
    label: "SMALL GROUPS",
    description:
      "Build strength with a coach in your corner. Small-group training keeps your plan personal and your progress on track.",
    image: coachImage,
    alt: "A coach helping a member through a strength exercise",
  },
  {
    number: "03",
    title: "Conditioning pit",
    label: "SHORT. FOCUSED. DONE.",
    description:
      "Sleds, carries, and conditioning sessions that make every minute count. Work hard, recover well, come back stronger.",
    image: gymImage,
    alt: "A gym bag ready for a training session",
  },
];

const faqs = [
  {
    question: "Do I need experience to get started?",
    answer:
      "Not at all. Your first visit starts with a conversation and a movement check. A coach will help you find a good place to begin.",
  },
  {
    question: "Can I train without a coach?",
    answer:
      "Yes. Open-floor training is available with every membership. Coaching is there whenever you want more guidance.",
  },
  {
    question: "Are memberships on contract?",
    answer:
      "No long-term contracts. Membership options are month to month; talk with our team about the details before you join.",
  },
  {
    question: "What should I bring for my first visit?",
    answer:
      "Bring comfortable training clothes, flat-soled shoes, and a water bottle. We’ll take care of the rest.",
  },
];

const navItems = [
  { label: "Training", href: "#training" },
  { label: "Our space", href: "#space" },
  { label: "Memberships", href: "#memberships" },
  { label: "FAQ", href: "#faq" },
];

export default function HtmlBody() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>(".reveal");
    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            currentObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 },
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const stage = document.querySelector<HTMLElement>(".space-story");
    const pin = stage?.querySelector<HTMLElement>(".space-pin");
    if (!stage || !pin) return;

    let frame = 0;
    const updateProgress = () => {
      frame = 0;
      const scrollRange = Math.max(1, stage.offsetHeight - pin.offsetHeight);
      const progress = Math.min(1, Math.max(0, -stage.getBoundingClientRect().top / scrollRange));
      stage.style.setProperty("--space-progress", progress.toFixed(3));
      stage.style.setProperty("--space-scale", (0.18 + progress * 0.82).toFixed(3));
    };
    const scheduleUpdate = () => {
      if (frame === 0) frame = window.requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);

    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      if (frame !== 0) window.cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    const stage = document.querySelector<HTMLElement>(".training-story");
    const pin = stage?.querySelector<HTMLElement>(".training-stage");
    if (!stage || !pin) return;

    const heading = pin.querySelector<HTMLElement>(".section-heading");
    const cards = Array.from(pin.querySelectorAll<HTMLElement>(".program-card"));
    let frame = 0;
    const updateProgress = () => {
      frame = 0;
      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reducedMotion) {
        stage.style.setProperty("--training-progress", "1");
        if (heading) heading.style.opacity = "";
        cards.forEach((card) => {
          card.style.opacity = "";
          card.style.filter = "";
        });
        return;
      }

      if (window.innerWidth <= 640) {
        stage.style.setProperty("--training-progress", "1");
        if (heading) heading.style.opacity = "";
        cards.forEach((card) => {
          card.style.opacity = "";
          card.style.filter = "";
        });
        return;
      }

      const sectionTop = stage.getBoundingClientRect().top;
      const progress = window.innerWidth <= 900
        ? Math.min(1, Math.max(0, (window.innerHeight - sectionTop) / (window.innerHeight + stage.offsetHeight)))
        : Math.min(
          1,
          Math.max(0, -sectionTop / Math.max(1, stage.offsetHeight - pin.offsetHeight)),
        );
      stage.style.setProperty("--training-progress", progress.toFixed(3));
      if (heading) heading.style.opacity = (0.18 + progress * 0.82).toFixed(3);

      cards.forEach((card, index) => {
        const revealStart = index * 0.28;
        const revealProgress = Math.min(1, Math.max(0, (progress - revealStart) / 0.44));
        card.style.opacity = (0.14 + revealProgress * 0.86).toFixed(3);
        card.style.filter = `blur(${((1 - revealProgress) * 3).toFixed(2)}px)`;
      });
    };
    const scheduleUpdate = () => {
      if (frame === 0) frame = window.requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);

    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      if (frame !== 0) window.cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    const stage = document.querySelector<HTMLElement>(".membership-story");
    const pin = stage?.querySelector<HTMLElement>(".membership-stage");
    const grid = pin?.querySelector<HTMLElement>(".membership-grid");
    if (!stage || !pin || !grid) return;

    const cards = Array.from(grid.querySelectorAll<HTMLElement>(".membership-card"));
    let frame = 0;
    const updateProgress = () => {
      frame = 0;
      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reducedMotion) {
        stage.style.setProperty("--membership-progress", "1");
        cards.forEach((card) => {
          card.style.setProperty("--stack-x", "0px");
          card.style.setProperty("--stack-y", "0px");
          card.style.setProperty("--stack-rotation", "0deg");
          card.style.setProperty("--stack-scale", "1");
          card.style.opacity = "";
          card.style.pointerEvents = "";
          card.style.zIndex = "";
          card.inert = false;
        });
        return;
      }

      if (window.innerWidth <= 640) {
        const heading = pin.querySelector<HTMLElement>(".section-heading");
        const pinStyle = window.getComputedStyle(pin);
        const headingStyle = heading ? window.getComputedStyle(heading) : null;
        const gridStartOffset =
          pin.clientTop +
          Number.parseFloat(pinStyle.paddingTop) +
          (heading?.offsetHeight ?? 0) +
          Number.parseFloat(headingStyle?.marginBottom ?? "0");
        const gridStart = pin.getBoundingClientRect().top + window.scrollY + gridStartOffset;
        const scrollRange = Math.max(1, pin.offsetHeight - gridStartOffset - grid.offsetHeight);
        const progress = Math.min(1, Math.max(0, (window.scrollY - gridStart) / scrollRange));
        const cardHeight = cards[0]?.offsetHeight ?? grid.clientHeight;
        const topOffset = 14 + (cardHeight - grid.clientHeight) / 2;
        const bottomOffset = (grid.clientHeight - cardHeight) / 2 - 14;
        const interpolate = (value: number, start: number, end: number) => {
          const progress = Math.min(1, Math.max(0, (value - start) / (end - start)));
          return progress * progress * (3 - 2 * progress);
        };
        let topCardOffset = -8;
        let bottomCardOffset = 0;

        if (progress >= 0.02 && progress < 0.1) {
          topCardOffset = -8 + (topOffset + 8) * interpolate(progress, 0.02, 0.1);
        } else if (progress < 0.34) {
          topCardOffset = topOffset;
        } else if (progress < 0.4) {
          topCardOffset = topOffset - (grid.clientHeight + cardHeight) * interpolate(progress, 0.34, 0.4);
        } else {
          topCardOffset = topOffset - grid.clientHeight - cardHeight;
        }

        if (progress < 0.02) {
          bottomCardOffset = 8;
        } else if (progress >= 0.52 && progress < 0.62) {
          bottomCardOffset = bottomOffset * interpolate(progress, 0.52, 0.62);
        } else if (progress < 0.52) {
          bottomCardOffset = 8;
        } else if (progress < 0.86) {
          bottomCardOffset = bottomOffset;
        } else if (progress < 0.93) {
          bottomCardOffset = bottomOffset + (grid.clientHeight + cardHeight) * interpolate(progress, 0.86, 0.93);
        } else {
          bottomCardOffset = bottomOffset + grid.clientHeight + cardHeight;
        }

        stage.style.setProperty("--membership-progress", progress.toFixed(3));
        cards[0]?.style.setProperty("--stack-y", `${Math.round(topCardOffset)}px`);
        cards[1]?.style.setProperty("--stack-y", "0px");
        cards[2]?.style.setProperty("--stack-y", `${Math.round(bottomCardOffset)}px`);
        cards.forEach((card) => {
          card.style.setProperty("--stack-x", "0px");
          card.style.setProperty("--stack-rotation", "0deg");
          card.style.setProperty("--stack-scale", "1");
        });

        if (cards[0] && cards[1] && cards[2]) {
          const topActive = progress < 0.4;
          const bottomActive = progress >= 0.52 && progress < 0.93;
          const visibleCard = topActive ? 0 : bottomActive ? 2 : 1;
          cards[0].style.zIndex = topActive ? "3" : "1";
          cards[1].style.zIndex = topActive || bottomActive ? "2" : "3";
          cards[2].style.zIndex = bottomActive ? "3" : "1";
          cards.forEach((card, index) => {
            const isVisible = progress < 0.02 || index === visibleCard;
            card.style.opacity = isVisible ? "1" : "0";
            card.style.pointerEvents = isVisible ? "auto" : "none";
            card.inert = !isVisible;
          });
        }
        return;
      }

      if (window.innerWidth <= 900) {
        stage.style.setProperty("--membership-progress", "1");
        cards.forEach((card) => {
          card.style.setProperty("--stack-x", "0px");
          card.style.setProperty("--stack-y", "0px");
          card.style.setProperty("--stack-rotation", "0deg");
          card.style.setProperty("--stack-scale", "1");
          card.style.opacity = "";
          card.style.pointerEvents = "";
          card.style.zIndex = "";
          card.inert = false;
        });
        return;
      }

      const scrollRange = Math.max(1, stage.offsetHeight - pin.offsetHeight);
      const progress = Math.min(1, Math.max(0, -stage.getBoundingClientRect().top / scrollRange));
      stage.style.setProperty("--membership-progress", progress.toFixed(3));
      const center = grid.clientWidth / 2;

      cards.forEach((card, index) => {
        const distanceToCenter = center - (card.offsetLeft + card.offsetWidth / 2);
        const rotation = (index - 1) * -5 * (1 - progress);
        const scale = 0.9 + progress * 0.1;
        card.style.setProperty("--stack-x", `${Math.round(distanceToCenter * (1 - progress))}px`);
        card.style.setProperty("--stack-rotation", `${rotation.toFixed(2)}deg`);
        card.style.setProperty("--stack-scale", scale.toFixed(3));
        card.style.opacity = "";
        card.style.pointerEvents = "";
        card.style.zIndex = "";
        card.inert = false;
      });
    };
    const scheduleUpdate = () => {
      if (frame === 0) frame = window.requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);

    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      if (frame !== 0) window.cancelAnimationFrame(frame);
    };
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Kiln home" onClick={closeMenu}>
          KILN<span className="brand-dot" />
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>
        <nav
          className={`primary-navigation${menuOpen ? " is-open" : ""}`}
          id="primary-navigation"
          aria-label="Main navigation"
        >
          {navItems.map((item) => (
            <a key={item.href} href={item.href} onClick={closeMenu}>
              {item.label}
            </a>
          ))}
          <a className="nav-cta" href="#contact" onClick={closeMenu}>
            Plan a visit <span aria-hidden="true">↗</span>
          </a>
        </nav>
      </header>

      <section
        className="hero"
        id="top"
        aria-labelledby="hero-title"
        onPointerMove={(event) => {
          if (
            event.pointerType !== "mouse" ||
            window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ) return;
          const bounds = event.currentTarget.getBoundingClientRect();
          const x = (event.clientX - bounds.left) / bounds.width - 0.5;
          const y = (event.clientY - bounds.top) / bounds.height - 0.5;
          event.currentTarget.style.setProperty("--pointer-x", `${x * 18}px`);
          event.currentTarget.style.setProperty("--pointer-y", `${y * 14}px`);
        }}
        onPointerLeave={(event) => {
          event.currentTarget.style.setProperty("--pointer-x", "0px");
          event.currentTarget.style.setProperty("--pointer-y", "0px");
        }}
      >
        <div className="hero-image" aria-hidden="true">
          <img src={heroImage} alt="" fetchPriority="high" />
        </div>
        <div className="hero-content">
          <p className="eyebrow"><span className="eyebrow-line" /> Strength club · Harrow Street</p>
          <h1 id="hero-title">
            <span className="hero-line hero-line-first">Built for</span>
            <span className="hero-line hero-line-second">the work.</span>
          </h1>
          <p className="hero-copy">
            A little more focus. A lot less noise. Find your strength in a
            training space made for showing up.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#contact">
              Come see the space <span aria-hidden="true">↗</span>
            </a>
            <a className="text-link" href="#training">
              Find your training <span aria-hidden="true">↓</span>
            </a>
          </div>
          <div className="hero-note">
            <span className="status-dot" />
            A better kind of strong starts here.
          </div>
        </div>
        <div className="hero-caption" aria-hidden="true">
          <span>01 / 03</span>
          <span>STRENGTH · COMMUNITY · PROGRESS</span>
        </div>
        <div className="hero-orbit" aria-hidden="true">
          <span>FOCUS · FORM · FEELING</span>
          <i />
        </div>
      </section>

      <section className="intro-strip" aria-label="Kiln at a glance">
        <p>Room to move. Coaches who care. Progress you can feel.</p>
        <a href="#space">Get to know Kiln <span aria-hidden="true">↗</span></a>
      </section>

      <section className="training-story" id="training" aria-label="Three ways to train at Kiln">
        <div className="training-stage training-section">
          <div className="section-heading reveal">
            <div>
              <p className="eyebrow"><span className="eyebrow-line" /> Find your rhythm</p>
              <h2>Three ways<br />to train here<span className="accent">.</span></h2>
            </div>
            <p className="section-intro">
              Whatever brings you in, there’s a way to make it yours. Start
              somewhere. Keep getting stronger.
            </p>
          </div>
          <div className="program-grid">
            {programs.map((program, index) => (
              <article
                className="program-card reveal"
                key={program.number}
                style={{ "--reveal-delay": `${index * 120}ms` } as CSSProperties & {
                  "--reveal-delay": string;
                }}
              >
                <a className="program-image" href="#contact" aria-label={`Ask us about ${program.title}`}>
                  <img src={program.image} alt={program.alt} loading="lazy" />
                  <span className="image-arrow" aria-hidden="true">↗</span>
                </a>
                <div className="program-info">
                  <div className="program-meta">
                    <span>{program.number}</span>
                    <span>{program.label}</span>
                  </div>
                  <h3>{program.title}</h3>
                  <p>{program.description}</p>
                  <a className="card-link" href="#contact">
                    Explore this option <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="space-story" id="space" aria-label="The Kiln training space">
        <div className="space-pin space-section">
          <div className="space-photo">
            <div className="space-photo-zoom">
              <img src={strengthFloorImage} alt="The calm, considered Kiln training floor" loading="lazy" />
              <span className="photo-caption">THE ROOM, BEFORE THE RUSH</span>
            </div>
          </div>
          <div className="space-copy">
            <p className="eyebrow"><span className="eyebrow-line" /> A place to focus</p>
            <h2>Good work<br />needs good<br /><span>space.</span></h2>
            <p>
              No crowded classes or clattering chaos. Just useful equipment,
              considered details, and enough room to give your training the
              attention it deserves.
            </p>
            <div className="space-details">
              <div><strong>01</strong><span>Open floor, all levels</span></div>
              <div><strong>02</strong><span>Coaches on the floor</span></div>
              <div><strong>03</strong><span>Space to make it yours</span></div>
            </div>
            <a className="text-link" href="#contact">Come take a look <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </section>

      <section className="membership-story" id="memberships" aria-label="Kiln memberships">
        <div className="membership-stage membership-section">
          <div className="section-heading reveal">
            <div>
              <p className="eyebrow"><span className="eyebrow-line" /> Make it a habit</p>
              <h2>Memberships<br />that meet you <span className="accent">here.</span></h2>
            </div>
            <p className="section-intro">
              Pick the kind of support that works for you. Not sure yet? Come
              visit, have a look around, and we’ll figure it out together.
            </p>
          </div>
          <div className="membership-grid">
            <article className="membership-card membership-card-ember">
              <p className="plan-kicker">YOUR OWN PACE</p>
              <h3>Ember</h3>
              <p className="plan-description">For independent training and a little more room to move.</p>
              <ul>
                <li>Full open-floor access</li>
                <li>Support when you need it</li>
                <li>Bring a friend to try it out</li>
              </ul>
              <a className="button button-outline" href="#contact">Ask about Ember <span aria-hidden="true">↗</span></a>
            </article>
            <article className="membership-card membership-featured">
              <span className="plan-badge">A LITTLE MORE GUIDANCE</span>
              <p className="plan-kicker">BUILD WITH A COACH</p>
              <h3>Forge</h3>
              <p className="plan-description">Open-floor access with a plan and a coach in your corner.</p>
              <ul>
                <li>Everything in Ember</li>
                <li>Small-group coached sessions</li>
                <li>Regular check-ins and progress tracking</li>
              </ul>
              <a className="button button-primary" href="#contact">Ask about Forge <span aria-hidden="true">↗</span></a>
            </article>
            <article className="membership-card membership-card-crucible">
              <p className="plan-kicker">PERSONAL SUPPORT</p>
              <h3>Crucible</h3>
              <p className="plan-description">For a closer coaching relationship and a plan built around you.</p>
              <ul>
                <li>Everything in Forge</li>
                <li>One-to-one coaching sessions</li>
                <li>A plan shaped around your goals</li>
              </ul>
              <a className="button button-outline" href="#contact">Ask about Crucible <span aria-hidden="true">↗</span></a>
            </article>
          </div>
          <p className="membership-note reveal">Flexible options. No pressure. We’ll help you choose what fits.</p>
        </div>
      </section>

      <div className="stack-sequence">
        <section className="coach-section section-pad stack-panel reveal">
          <div className="coach-image reveal">
            <img src={coachImage} alt="A Kiln coach guiding a member through a lift" loading="lazy" />
            <div className="coach-image-tag">IN YOUR CORNER <span>— ALWAYS</span></div>
          </div>
          <div className="coach-copy reveal">
            <p className="eyebrow"><span className="eyebrow-line" /> Good people. Better coaching.</p>
            <h2>Here to help<br />you find your<br /><span>strong.</span></h2>
            <p>
              Our coaches meet you where you are, pay attention to the details,
              and help you build a practice that lasts. No shouting. No shortcuts.
              Just good coaching, right when you need it.
            </p>
            <a className="button button-outline" href="#contact">
              Meet your next coach <span aria-hidden="true">↗</span>
            </a>
          </div>
        </section>

        <section className="quote-section stack-panel reveal">
          <span className="quote-mark" aria-hidden="true">“</span>
          <blockquote className="reveal">
            The best part isn’t lifting more. It’s knowing I can keep showing up.
          </blockquote>
          <p className="quote-credit">A NOTE FROM THE KILN COMMUNITY</p>
        </section>

        <section className="faq-section section-pad stack-panel reveal" id="faq">
          <div className="faq-heading reveal">
            <p className="eyebrow"><span className="eyebrow-line" /> Good questions</p>
            <h2>Before you<br />walk in<span className="accent">.</span></h2>
            <p>Not seeing your question? Come say hello and we’ll help you out.</p>
            <a className="text-link" href="#contact">Get in touch <span aria-hidden="true">↗</span></a>
          </div>
          <div className="faq-list reveal">
            {faqs.map((faq) => (
              <details className="faq-item" key={faq.question}>
                <summary>{faq.question}<span className="faq-icon" aria-hidden="true" /></summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>
      </div>

      <section className="contact-section" id="contact">
        <div className="contact-content reveal">
          <p className="eyebrow"><span className="eyebrow-line" /> Your first step is easy</p>
          <h2>Come as<br />you are<span className="accent">.</span></h2>
          <p>
            Drop by, meet the team, and see if Kiln feels right for you. No
            pressure, just a proper look around.
          </p>
          <a
            className="button button-primary"
            href="https://wa.me/2349030652905"
            target="_blank"
            rel="noopener noreferrer"
          >
            Contact us <span aria-hidden="true">↗</span>
          </a>
          <span className="contact-note">We’d love to show you around. No pressure, just a proper look.</span>
        </div>
        <div className="contact-image" aria-hidden="true">
          <img src={gymImage} alt="" loading="lazy" />
        </div>
      </section>

      <footer className="site-footer">
        <a className="brand" href="#top" aria-label="Kiln home">
          KILN<span className="brand-dot" />
        </a>
        <p>Strength, without the noise.</p>
        <a href="#top" className="back-to-top">Back to top ↑</a>
        <div className="footer-credit">
          <span>Built by Abiola Marvellous</span>
          <a href="tel:+2349030652905">+2349030652905</a>
          <span className="footer-copy">© {new Date().getFullYear()} KILN STRENGTH CLUB</span>
        </div>
      </footer>
    </main>
  );
}
