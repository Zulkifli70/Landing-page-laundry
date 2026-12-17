import React, { useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  Menu,
  Shirt,
  Sparkles,
  Truck,
  WashingMachine,
  X,
} from "lucide-react";
import "./style.css";

gsap.registerPlugin(ScrollTrigger, useGSAP);

function App() {
  const root = useRef(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [booking, setBooking] = useState({
    name: "",
    phone: "",
    service: "Wash & fold",
    date: "",
    notes: "",
  });

  useGSAP(
    () => {
      const reduce = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      if (reduce) return;
      const intro = gsap.timeline({ defaults: { ease: "power3.out" } });
      intro
        .from(".nav-inner", { y: -18, opacity: 0, duration: 0.7 })
        .from(
          ".hero-kicker, .hero-title-line, .hero-copy, .hero-actions",
          { y: 24, opacity: 0, stagger: 0.12, duration: 0.8 },
          "-=.35",
        )
        .from(
          ".hero-photo",
          {
            clipPath: "inset(12% 0 0 0 round 20px)",
            scale: 1.04,
            duration: 1.1,
          },
          "-=.65",
        );
      gsap.utils.toArray("[data-reveal]").forEach((el) => {
        gsap.from(el, {
          y: 32,
          opacity: 0,
          duration: 0.75,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 86%", once: true },
        });
      });
      gsap.to(".hero-photo img", {
        yPercent: 10,
        ease: "none",
        scrollTrigger: {
          trigger: ".hero-photo",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
      gsap.to(".photo-note", {
        y: -22,
        ease: "none",
        scrollTrigger: {
          trigger: ".story-photo",
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
      root.current
        ?.querySelectorAll(".button, .nav-cta, .nav-mobile-cta")
        .forEach((button) => {
          const icon = button.querySelector("svg");
          const lift = gsap.to(button, {
            y: -3,
            duration: 0.22,
            ease: "power2.out",
            paused: true,
          });
          const iconNudge = icon
            ? gsap.to(icon, {
                x: 4,
                duration: 0.22,
                ease: "power2.out",
                paused: true,
              })
            : null;
          button.addEventListener("pointerenter", () => lift.play());
          button.addEventListener("pointerleave", () => lift.reverse());
          if (iconNudge) {
            button.addEventListener("pointerenter", () => iconNudge.play());
            button.addEventListener("pointerleave", () => iconNudge.reverse());
          }
          button.addEventListener("pointerdown", () =>
            gsap.to(button, { scale: 0.97, duration: 0.1, overwrite: true }),
          );
          button.addEventListener("pointerup", () =>
            gsap.to(button, {
              scale: 1,
              duration: 0.2,
              ease: "back.out(2)",
              overwrite: true,
            }),
          );
        });
    },
    { scope: root },
  );

  function submit(e) {
    e.preventDefault();
    const message = `Hi! I'd like to request a laundry pickup.\nName: ${booking.name}\nWhatsApp: ${booking.phone}\nPickup address: ${booking.address}\nService: ${booking.service}\nPreferred pickup date: ${booking.date}\nNotes: ${booking.notes || "None"}`;
    const whatsappNumber = import.meta.env.VITE_WHATSAPP_NUMBER;
    if (!whatsappNumber) {
      window.alert(
        "WhatsApp booking is not connected yet. Please contact the laundry directly to book.",
      );
      return;
    }
    window.open(
      `https://wa.me/${whatsappNumber.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer",
    );
  }

  function updateBooking(e) {
    setBooking({ ...booking, [e.target.name]: e.target.value });
  }

  return (
    <div ref={root}>
      <div className="announcement">
        <span className="announcement-dot" /> YOUR WEEKEND CALLED. IT’S FREE
        AGAIN.{" "}
        <a href="#how">
          See how it works <ArrowRight size={13} />
        </a>
      </div>
      <header className="site-header">
        <nav className="nav-inner wrap" aria-label="Main navigation">
          <a className="brand" href="#top" aria-label="Fold home">
            <span className="brand-mark">
              <span />
              <span />
              <span />
            </span>
            fold<span className="brand-period">.</span>
          </a>
          <div className={`nav-links ${menuOpen ? "is-open" : ""}`}>
            <a href="#how" onClick={() => setMenuOpen(false)}>
              How it works
            </a>
            <a href="#services" onClick={() => setMenuOpen(false)}>
              Services
            </a>
            <a href="#story" onClick={() => setMenuOpen(false)}>
              Our approach
            </a>
            <a
              className="nav-mobile-cta"
              href="#start"
              onClick={() => setMenuOpen(false)}
            >
              Get started <ArrowUpRight size={15} />
            </a>
          </div>
          <a className="nav-cta" href="#start">
            Book a pickup <ArrowUpRight size={15} />
          </a>
          <button
            className="menu-toggle"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </nav>
      </header>

      <main id="top">
        <section className="hero wrap">
          <div className="hero-content">
            <p className="eyebrow hero-kicker">
              <span className="eyebrow-rule" /> THE GOOD KIND OF CLEAN
            </p>
            <h1>
              <span className="hero-title-line">Laundry day,</span>
              <span className="hero-title-line">
                off your <em>list.</em>
              </span>
            </h1>
            <p className="hero-copy">
              We pick it up, give it the care it deserves, and bring it back
              folded. You get your time back. Pretty good trade.
            </p>
            <div className="hero-actions">
              <a className="button button-blue" href="#start">
                Schedule a pickup <ArrowRight size={17} />
              </a>
              <a className="text-link" href="#how">
                How it works <ArrowDown size={15} />
              </a>
            </div>
            <div className="hero-proof">
              <div className="proof-stars">★★★★★</div>
              <span>Fresh clothes. Fewer chores.</span>
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-photo">
              <img
                src="/img3.jpeg"
                width="1536"
                height="1024"
                fetchPriority="high"
                alt="Welcoming laundry shop exterior"
              />
              <div className="photo-shade" />
            </div>
            <div className="image-stamp">
              <span>
                WASHED
                <br />
                WITH CARE
              </span>
              <Sparkles size={18} />
            </div>
            <div className="hero-caption">
              <span className="caption-line" /> A little less laundry. A lot
              more life.
            </div>
          </div>
          <span className="hero-index">
            01 <i /> 04
          </span>
        </section>

        <section className="ticker" aria-label="Our service values">
          <div className="ticker-track">
            {Array.from({ length: 2 }, (_, i) => (
              <span key={i}>
                PICKUP ON YOUR SCHEDULE <b>✳</b> WASHED WITH CARE <b>✳</b>{" "}
                FOLDED JUST RIGHT <b>✳</b> BACK AT YOUR DOOR <b>✳</b> LESS
                CHORE, MORE YOU <b>✳</b>
              </span>
            ))}
          </div>
        </section>

        <section id="how" className="how-section section-pad wrap">
          <div className="section-heading" data-reveal>
            <div>
              <p className="eyebrow">
                <span className="eyebrow-rule" /> THE EASY PART
              </p>
              <h2>
                Three steps.
                <br />
                <em>Zero laundry.</em>
              </h2>
            </div>
            <p className="heading-aside">
              A refreshingly simple routine. The kind you’ll wonder how you did
              without.
            </p>
          </div>
          <div className="steps">
            <article className="step" data-reveal>
              <div className="step-top">
                <span className="step-num">01</span>
                <div className="step-icon">
                  <Truck />
                </div>
              </div>
              <h3>We come to you</h3>
              <p>
                Pick a time that works. Leave your bag by the door. We’ll take
                it from there.
              </p>
              <span className="step-dash" />
            </article>
            <article className="step step-featured" data-reveal>
              <div className="step-top">
                <span className="step-num">02</span>
                <div className="step-icon">
                  <WashingMachine />
                </div>
              </div>
              <h3>A proper clean</h3>
              <p>
                Your clothes get sorted, washed with care, and handled like
                they’re our own.
              </p>
              <span className="step-dash" />
            </article>
            <article className="step" data-reveal>
              <div className="step-top">
                <span className="step-num">03</span>
                <div className="step-icon">
                  <Shirt />
                </div>
              </div>
              <h3>Back, beautifully folded</h3>
              <p>
                Clean, neat, and ready to go straight into your drawers. That’s
                the good stuff.
              </p>
              <span className="step-dash" />
            </article>
          </div>
        </section>

        <section id="services" className="service-section">
          <div className="service-layout wrap">
            <div className="service-image" data-reveal>
              <img
                src="/img2.jpeg"
                width="1700"
                height="1133"
                loading="lazy"
                alt="Neatly folded clean laundry ready to be put away"
              />
              <span className="image-label">THE FRESH-FOLD FEELING</span>
            </div>
            <div className="service-copy" data-reveal>
              <p className="eyebrow">
                <span className="eyebrow-rule" /> YOUR CLOTHES, LOOKED AFTER
              </p>
              <h2>
                Care that shows
                <br />
                in the <em>details.</em>
              </h2>
              <p className="service-intro">
                The favorite shirt. The soft old sweatshirt. The things you
                reach for every week. We treat every load with a little more
                thought.
              </p>
              <ul className="care-list">
                <li>
                  <span>
                    <Check size={14} />
                  </span>{" "}
                  Sorted by color and fabric
                </li>
                <li>
                  <span>
                    <Check size={14} />
                  </span>{" "}
                  Folded and ready to put away
                </li>
                <li>
                  <span>
                    <Check size={14} />
                  </span>{" "}
                  Preferences remembered for next time
                </li>
              </ul>
              <a className="text-link dark-link" href="#start">
                Find your fresh-start rhythm <ArrowRight size={16} />
              </a>
            </div>
          </div>
        </section>

        <section id="story" className="story-section section-pad wrap">
          <div className="story-copy" data-reveal>
            <p className="eyebrow">
              <span className="eyebrow-rule" /> A SMALL THING THAT ADDS UP
            </p>
            <h2>
              More room for
              <br />
              the <em>good stuff.</em>
            </h2>
            <p>
              That hour back. The clear corner of the bedroom. The Sunday that
              doesn’t disappear into chores. That’s what we’re here for.
            </p>
            <a className="text-link" href="#start">
              Give laundry the day off <ArrowRight size={16} />
            </a>
          </div>
          <div className="story-photo" data-reveal>
            <img
              src="/img1.jpeg"
              width="1730"
              height="1153"
              loading="lazy"
              alt="A peaceful, sunlit laundry space"
            />
            <div className="photo-note">
              <span className="note-spark">✳</span>
              <span>
                LESS LAUNDRY
                <br />
                ON YOUR MIND
              </span>
            </div>
          </div>
        </section>

        <section className="quote-section">
          <div className="quote-inner wrap" data-reveal>
            <span className="quote-mark" aria-hidden="true">
              ✳
            </span>
            <blockquote>
              Leave the laundry to us. Keep your time for the people and things
              you love.
            </blockquote>
            <div className="quote-attribution">
              <span className="quote-rule" /> More time for your kind of day
            </div>
          </div>
        </section>

        <section id="start" className="start-section wrap">
          <div className="start-card booking-card" data-reveal>
            <div className="start-copy">
              <p className="eyebrow">
                <span className="eyebrow-rule" /> BOOK A PICKUP
              </p>
              <h2>
                We’ll handle the
                <br />
                <em>laundry part.</em>
              </h2>
              <p>
                Tell us where and when. We’ll confirm the pickup with you on
                WhatsApp.
              </p>
              <div className="whatsapp-hint">
                <span /> Request goes straight to WhatsApp
              </div>
            </div>
            <form className="booking-form" onSubmit={submit}>
              <p className="form-section-title">Your details</p>
              <div className="booking-fields">
                <label>
                  Your name
                  <input
                    name="name"
                    autoComplete="name"
                    required
                    placeholder="e.g. Dita Pratama"
                    value={booking.name}
                    onChange={updateBooking}
                  />
                </label>
                <label>
                  WhatsApp number
                  <input
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    required
                    placeholder="08xx xxxx xxxx"
                    value={booking.phone}
                    onChange={updateBooking}
                  />
                </label>
                <label className="full-field">
                  Pickup address
                  <textarea
                    name="address"
                    autoComplete="street-address"
                    rows="2"
                    required
                    placeholder="Street, building, area, and any directions"
                    value={booking.address || ""}
                    onChange={updateBooking}
                  />
                </label>
                <label>
                  Service
                  <select
                    name="service"
                    value={booking.service}
                    onChange={updateBooking}
                  >
                    <option>Wash & fold</option>
                    <option>Wash only</option>
                    <option>Ironing</option>
                    <option>Other</option>
                  </select>
                </label>
                <label>
                  Pickup date
                  <input
                    name="date"
                    type="date"
                    required
                    value={booking.date}
                    onChange={updateBooking}
                  />
                </label>
                <label className="full-field">
                  Notes <span>(optional)</span>
                  <textarea
                    name="notes"
                    rows="2"
                    placeholder="Anything we should know about your laundry?"
                    value={booking.notes}
                    onChange={updateBooking}
                  />
                </label>
              </div>
              <button
                className="button button-blue booking-submit"
                type="submit"
              >
                Request pickup on WhatsApp <ArrowRight size={16} />
              </button>
              <span className="form-note">
                We’ll confirm the details with you in WhatsApp.
              </span>
            </form>
            <div className="start-flower">✳</div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-main wrap">
          <a className="brand footer-brand" href="#top">
            <span className="brand-mark">
              <span />
              <span />
              <span />
            </span>
            fold<span className="brand-period">.</span>
          </a>
          <p>
            Good care for the clothes
            <br />
            you live in.
          </p>
          <div className="footer-links">
            <a href="#how">How it works</a>
            <a href="#services">Services</a>
            <a href="#start">Get in touch</a>
          </div>
          <a href="#top" className="back-top">
            BACK TO TOP <ArrowUpRight size={14} />
          </a>
        </div>
        <div className="footer-bottom wrap">
          <span>© 2026 Fold Laundry</span>
          <span>Made for a lighter load.</span>
        </div>
      </footer>
    </div>
  );
}

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
