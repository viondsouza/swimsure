import EnquiryForm from "./_ui/EnquiryForm";
import SiteHeader from "./_ui/SiteHeader";
import SiteFooter from "./_ui/SiteFooter";
import SocietyCalculator from "./_ui/SocietyCalculator";

// Free photos from Unsplash (Unsplash License). Kevin Paes: unsplash.com/photos/1AZzPJWhyMQ
const unsplash = (id: string, w: number, h?: number) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&q=75&w=${w}${h ? `&h=${h}` : ""}`;
const HERO = "photo-1651614158095-b98b6c1da74b";
const COACH_LINE = "photo-1778145214610-9f3a5efd5760";
const HANDS_ON = "photo-1778141580411-b651578c5acf";

const WHATSAPP = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/\D/g, "");
const waLink = WHATSAPP
  ? `https://wa.me/${WHATSAPP}?text=${encodeURIComponent("Hi SwimSure! I'd like to know about swimming lessons in my society.")}`
  : null;

const Yes = () => (
  <svg viewBox="0 0 20 20" width="20" height="20" className="mark mark-yes" role="img" aria-label="Yes">
    <path d="M4.5 10.5l3.5 3.5 7.5-8" />
  </svg>
);
const No = () => (
  <svg viewBox="0 0 20 20" width="20" height="20" className="mark mark-no" role="img" aria-label="No">
    <path d="M6 6l8 8M14 6l-8 8" />
  </svg>
);

// Comparison rows: [label, SwimSure, top academy, freelance coach]
type Cell = string | boolean;
const COMPARE: [string, Cell, Cell, Cell][] = [
  ["Where", "Your building", "Across the city", "Your building"],
  ["Price a class", "₹450", "₹525", "Varies"],
  ["Certified coach", true, true, "Sometimes"],
  ["Lifeguard on deck", true, "Venue staff", false],
  ["Children a batch", "Max 10", "Varies", "Varies"],
  ["Insured", true, true, false],
];

const SAFETY: [string, string][] = [
  ["A coach and a lifeguard", "Two adults at every batch, every time. No batch ever runs short-staffed."],
  ["10 children, no more", "Small groups sorted by level, so the coach can see every child."],
  ["Insured, in writing", "Every pool is insured and covered by a written agreement with the society."],
];

const FAQ: [string, string][] = [
  [
    "My child can't swim at all. Is that okay?",
    "Yes. Most children start as beginners. The coach groups them by level, from floating and breathing up to full strokes.",
  ],
  [
    "What is the free water-safety day?",
    "A free session at your society's pool for every child, before anyone pays. Your child meets the coach and the lifeguard, and you see how a class runs.",
  ],
  [
    "How much is it, and how do I pay?",
    "₹5,400 a month for 12 classes (₹450 a class), prepaid by UPI. Fees are shown before GST.",
  ],
  [
    "When are the classes?",
    "Monday, Wednesday and Friday evenings, in three batches between 5 and 8 pm. Your child joins one batch.",
  ],
  [
    "Our society doesn't have SwimSure yet. Can I still sign up?",
    "Yes. Tell us your society's name and we'll speak to your committee. A few parents asking usually gets a quick yes.",
  ],
  [
    "When do you start?",
    "Our first society pilot opens in early 2027. Enquire now and you'll hear first when a pool near you opens.",
  ],
];

const LANES = [
  { time: "5–6 pm", lane: "Lane 1" },
  { time: "6–7 pm", lane: "Lane 2" },
  { time: "7–8 pm", lane: "Lane 3" },
];

export default function Home() {
  return (
    <>
      <SiteHeader />

      <main id="top">
        {/* HERO: the class itself, then the offer */}
        <section className="hero" data-enter>
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <p className="hero-note">Pilot opens early 2027 in Bengaluru</p>
              <h1>Swimming lessons in your society&apos;s own pool</h1>
              <p className="lede">A certified coach and a lifeguard at every batch, for ages 5 to 12.</p>
              <div className="hero-actions">
                <a href="#enquire-parent" className="btn btn-primary">
                  Book a free water-safety day
                </a>
                <a href="#enquire-society" className="text-link">
                  I&apos;m on a society committee
                </a>
              </div>
              <dl className="hero-facts">
                <div>
                  <dt>Per class</dt>
                  <dd>₹450</dd>
                </div>
                <div>
                  <dt>Per batch</dt>
                  <dd>Max 10</dd>
                </div>
                <div>
                  <dt>Travel</dt>
                  <dd>0 km</dd>
                </div>
              </dl>
            </div>
            <figure className="hero-photo">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={unsplash(HERO, 1200)}
                srcSet={`${unsplash(HERO, 640)} 640w, ${unsplash(HERO, 960)} 960w, ${unsplash(HERO, 1400)} 1400w`}
                sizes="(max-width: 900px) 100vw, 50vw"
                alt="Children practising with kickboards in a pool, with an instructor holding a rescue float"
                fetchPriority="high"
              />
            </figure>
          </div>
        </section>

        {/* HOW IT WORKS: a real sequence, so it is numbered */}
        <section className="section" id="how">
          <div className="wrap split-photo">
            <figure className="photo">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={unsplash(COACH_LINE, 900, 1100)}
                srcSet={`${unsplash(COACH_LINE, 600, 733)} 600w, ${unsplash(COACH_LINE, 900, 1100)} 900w`}
                sizes="(max-width: 900px) 100vw, 45vw"
                alt="A coach crouched at the pool edge teaching a row of children holding kickboards"
                loading="lazy"
              />
            </figure>
            <div>
              <h2>The society gives the pool. We run the swim school.</h2>
              <ol className="steps">
                <li>
                  <h3>Your society signs</h3>
                  <p>The committee gives SwimSure the coaching rights and earns 15% of the fees.</p>
                </li>
                <li>
                  <h3>We staff the pool</h3>
                  <p>A certified coach and a lifeguard at every batch, fully insured.</p>
                </li>
                <li>
                  <h3>Your child swims</h3>
                  <p>Walk downstairs and drop them off. Pay by UPI, get updates on WhatsApp.</p>
                </li>
              </ol>
            </div>
          </div>
        </section>

        {/* TIMETABLE: the signature, drawn as the pool's own lanes */}
        <section className="section section-tile" id="timetable" aria-labelledby="tt-h">
          <div className="wrap">
            <div className="tt-head">
              <h2 id="tt-h">Three evenings a week, one lane per batch</h2>
              <p className="sub">Monday, Wednesday and Friday. Your child joins one batch, grouped by level.</p>
            </div>
            <ol className="pool" aria-label="Evening batches">
              {LANES.map((l) => (
                <li key={l.lane} className="lane">
                  <span className="lane-name">{l.lane}</span>
                  <span className="lane-time">{l.time}</span>
                  <span className="lane-cap">Up to 10 children, 1 coach, 1 lifeguard</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* SAFETY + COMPARISON */}
        <section className="section" id="safety">
          <div className="wrap">
            <div className="split-photo reverse">
              <div>
                <h2>Safe lessons shouldn&apos;t be across the city</h2>
                <ul className="promises">
                  {SAFETY.map(([t, d]) => (
                    <li key={t}>
                      <h3>{t}</h3>
                      <p>{d}</p>
                    </li>
                  ))}
                </ul>
              </div>
              <figure className="photo">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={unsplash(HANDS_ON, 900, 1000)}
                  srcSet={`${unsplash(HANDS_ON, 600, 667)} 600w, ${unsplash(HANDS_ON, 900, 1000)} 900w`}
                  sizes="(max-width: 900px) 100vw, 45vw"
                  alt="A coach in the water supporting a child learning to float"
                  loading="lazy"
                />
              </figure>
            </div>

            <div className="compare-wrap">
              <table className="compare">
                <caption>How SwimSure compares</caption>
                <thead>
                  <tr>
                    <td />
                    <th scope="col" className="us">
                      SwimSure
                    </th>
                    <th scope="col">Top academy</th>
                    <th scope="col">Freelance coach</th>
                  </tr>
                </thead>
                <tbody>
                  {COMPARE.map(([label, ...cells]) => (
                    <tr key={label}>
                      <th scope="row">{label}</th>
                      {cells.map((c, i) => (
                        <td key={i} className={i === 0 ? "us" : undefined}>
                          {c === true ? <Yes /> : c === false ? <No /> : c}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* PRICE: the offer, set big */}
        <section className="section section-deck" id="price">
          <div className="wrap price">
            <div>
              <h2>One monthly plan</h2>
              <p className="price-figure">
                ₹5,400<span>a month</span>
              </p>
              <p className="sub">
                12 classes, ₹450 each, paid by UPI. Less than the ₹525 a class a top academy charges, and no driving.
              </p>
            </div>
            <div className="price-side">
              <ul className="ticks">
                <li>12 classes, grouped by level</li>
                <li>Coach and lifeguard at every class</li>
                <li>A free water-safety day first</li>
              </ul>
              <a href="#enquire-parent" className="btn btn-primary">
                Book a free water-safety day
              </a>
              <p className="fine">Fees shown before GST.</p>
            </div>
          </div>
        </section>

        {/* SOCIETIES: the one deep band */}
        <section className="section section-deep" id="societies">
          <div className="wrap split">
            <div>
              <h2>For society committees: your pool, made safe and earning</h2>
              <ul className="ticks">
                <li>A trained lifeguard at every batch</li>
                <li>15% of all fees to the society fund</li>
                <li>Zero cost, insured, 1-year written agreement</li>
              </ul>
              <p className="court">
                In Aug 2024 the Karnataka High Court sent a Bengaluru society&apos;s office bearers to trial after a
                9-year-old drowned in their unguarded pool.
              </p>
              <a href="#enquire-society" className="btn btn-light">
                Bring SwimSure to our pool
              </a>
            </div>
            <SocietyCalculator />
          </div>
        </section>

        {/* FAQ */}
        <section className="section" id="faq">
          <div className="wrap faq-grid">
            <h2>Questions parents ask</h2>
            <div className="faq">
              {FAQ.map(([q, a]) => (
                <details key={q}>
                  <summary>{q}</summary>
                  <p>{a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* FORM */}
        <section className="section section-deck enquire" id="enquire">
          <span id="enquire-parent" className="anchor" />
          <span id="enquire-society" className="anchor" />
          <span id="enquire-coach" className="anchor" />
          <div className="wrap split top">
            <div>
              <h2>Save your child&apos;s spot</h2>
              <p className="sub">
                Fill this in and you&apos;ll get a confirmation email straight away. We call back within one working
                day.
              </p>
              <figure className="founder">
                <blockquote>
                  &ldquo;12 years in the water: I know who to hire, and what safe looks like.&rdquo;
                </blockquote>
                <figcaption>
                  <b>Vion Dsouza</b>, founder. State-level competitive swimmer for 12 years.
                </figcaption>
              </figure>
            </div>
            <div className="form-card">
              <EnquiryForm />
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />

      {/* Phones: booking button always within reach */}
      <div className="mobile-cta">
        <a href="#enquire-parent" className="btn btn-primary btn-block">
          Book a free water-safety day
        </a>
      </div>

      {waLink && (
        <a href={waLink} className="wa-float" target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
          <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden>
            <path
              fill="currentColor"
              d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.4 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .1-3.3-.7-2.8-1.1-4.5-3.9-4.7-4.1-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.3.5-.4.4c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.2.1.7-.1 1.3Z"
            />
          </svg>
        </a>
      )}
    </>
  );
}
