import Image from "next/image";
import Header from "@/components/Header";
import Motion from "@/components/Motion";
import FooterHeight from "@/components/FooterHeight";
import Kinetic from "@/components/Kinetic";
import Pic from "@/components/Pic";
import BreathSun from "@/components/BreathSun";
import Values from "@/components/Values";
import WhyPanels from "@/components/WhyPanels";
import VideoCard from "@/components/VideoCard";
import { Arrow, Facebook, Instagram, Star, WhatsApp, Youtube } from "@/components/Icons";
import { DATES, METHOD, NAV, REVIEWS, SOCIAL, TEACH, VIDEOS, WHATSAPP, waLink } from "@/lib/content";

const socialIcon = { Instagram, Facebook, YouTube: Youtube } as const;

export default function Home() {
  // Three rows of five different reviews, so every track is wider than the widest screen
  // and no reviewer appears twice in one row.
  const pick = (ids: number[]) => ids.map((i) => REVIEWS[i]);
  const rows = [pick([0, 1, 2, 3, 4]), pick([5, 6, 7, 10, 11]), pick([8, 9, 12, 13, 14])];

  return (
    <>
      <script
        // Hides the hero's start state before first paint, only when motion is allowed.
        dangerouslySetInnerHTML={{
          __html:
            "if(!matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('motion')",
        }}
      />
      <a href="#main" className="skip">
        Skip to content
      </a>
      <Header />

      <main id="main">
        {/* ─────────── Hero ─────────── */}
        <section id="home" className="hero frame" data-hero aria-label="Zuna Yoga">
          <div className="hero__media">
            <Pic src="/img/hero.webp" small="/img/hero-1200.webp" alt="Student in a back bend during a Zuna Yoga teacher training class" preload />
          </div>
          <div className="hero__copy">
            <BreathSun />
            <Kinetic as="h1" text="An integrated education in breath, body & presence" />
            <p className="hero__lead" data-hero-fade>
              Zuna Yoga® is a school of yoga and meditation, teaching in Bali since 2009.
            </p>
            <div className="hero__actions" data-hero-fade>
              <a href="#dates" className="btn btn--gold">
                See 2027 dates <Arrow />
              </a>
              <a href="#programs" className="btn btn--line">
                Explore programs
              </a>
            </div>
            <div className="hero__badges" data-hero-fade>
              <Image src="/img/rys200.webp" alt="Yoga Alliance RYS 200" width={56} height={56} />
              <Image src="/img/rys300.webp" alt="Yoga Alliance RYS 300" width={56} height={56} />
              <span>Registered with Yoga Alliance</span>
            </div>
          </div>
        </section>

        {/* ─────────── Soul Science ─────────── */}
        <section id="philosophy" className="soul frame">
          <div className="soul__text">
            <Kinetic text="Soul Science" className="h2" />
            <p className="lead" data-reveal>
              Where ancient wisdom meets modern understanding of the human system. Non-dogmatic and non-religious.
            </p>
            <blockquote className="soul__quote" data-reveal>
              <p>We teach the tradition, the practices and the evidence behind them, cultivating free thinkers, not followers.</p>
              <footer>Everett Newell, founder of Zuna Yoga®</footer>
            </blockquote>
            <p className="soul__note" data-reveal>
              Zuna is drawn from śuna (शुन), Monier-Williams, A Sanskrit-English Dictionary (1899), p. 1082.
            </p>
          </div>
          <div className="soul__bento" data-reveal-group>
            <div className="tile tile--sand">
              <p className="def__script" lang="sa" aria-hidden="true">
                शुन
              </p>
              <p className="def__word">Zuna</p>
              <p className="def__meta">Sanskrit: growth, success, prosperity</p>
              <p>Yoga has always been a science of human potential: a way to thrive.</p>
            </div>
            <div className="tile tile--sand">
              <p className="def__script" lang="sa" aria-hidden="true">
                योग
              </p>
              <p className="def__word">Yoga</p>
              <p className="def__meta">Sanskrit: to connect, align, integrate</p>
              <p>A living system for self-development, embodied as awareness in action.</p>
            </div>
            <div className="tile tile--img">
              <Pic src="/img/presence.webp" small="/img/presence-800.webp" alt="Student holding a focused pose in a black and white portrait" />
            </div>
            <div className="tile tile--olive">
              <ul className="pillars">
                <li>Yogic tradition</li>
                <li>Somatic intelligence</li>
                <li>Modern science</li>
              </ul>
              <p style={{ color: "var(--on-dark-muted)" }}>
                Traditional yoga, breathwork, meditation, nervous system education and yogic philosophy in one modern approach.
              </p>
            </div>
          </div>
        </section>

        {/* ─────────── Values ─────────── */}
        <section id="values" className="values frame" aria-label="Our values">
          <div className="values__bg">
            <Pic src="/img/leaves.webp" small="/img/leaves-1200.webp" alt="" />
          </div>
          <Values />
        </section>

        {/* ─────────── Method ─────────── */}
        <section id="method" className="method frame">
          <div className="method__grid">
            <div className="method__head">
              <Kinetic text="The Zuna Yoga® Method" className="h2" />
              <p className="lead" data-reveal>
                Hatha and Tantra traditions alongside the science behind them, designed to build confidence and awaken inner wisdom.
              </p>
            </div>
            {METHOD.map((m) => (
              <article key={m.title} className="mcard" data-reveal>
                <div className="mcard__img">
                  <Image src={m.img} alt={m.alt} fill sizes="(min-width: 1024px) 17vw, (min-width: 640px) 50vw, 100vw" />
                </div>
                <div className="mcard__body">
                  <h3>{m.title}</h3>
                  <p>{m.text}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ─────────── How we teach ─────────── */}
        <section id="teaching" className="teach frame">
          <div className="teach__text">
            <Kinetic text="How we teach" className="h2" />
            <p className="lead" data-reveal>
              A modern pedagogy for embodied intelligence: experiential practice, reflection and dialogue.
            </p>
            <p className="teach__facts" data-reveal>
              Since 2009: <strong>82 trainings</strong>, <strong>2,000+ graduates</strong> and a <strong>99% completion</strong> rate.
            </p>
            <div data-reveal>
              <a href="#dates" className="btn btn--ink">
                Find your training <Arrow />
              </a>
            </div>
          </div>
          <div className="teach__rows" data-reveal-group>
            {TEACH.map((t) => (
              <article key={t.title} className="trow">
                <div className="trow__img">
                  <Image src={t.img} alt={t.alt} fill sizes="(min-width: 1024px) 25vw, 100vw" />
                </div>
                <div className="trow__body">
                  <h3>{t.title}</h3>
                  <p>{t.text}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ─────────── Programs ─────────── */}
        <section id="programs" className="programs frame">
          <div className="programs__grid" data-reveal-group>
            <div className="ptile ptile--intro">
              <h2 className="h2">Our programs</h2>
              <p>A coherent ecosystem for study, practice and long-term integration.</p>
              <div className="ptile__badges">
                <Image src="/img/rys200.webp" alt="Yoga Alliance RYS 200" width={68} height={68} />
                <Image src="/img/rys300.webp" alt="Yoga Alliance RYS 300" width={68} height={68} />
              </div>
            </div>

            <div className="ptile ptile--photo">
              <Pic src="/img/prog-meditation.webp" small="/img/prog-meditation-700.webp" alt="Students resting in a forward fold in the open-air shala" />
            </div>

            <div className="ptile ptile--split">
              <div className="ptile__img">
                <Image src="/img/prog-retreat.webp" alt="Student in a low lunge at Saridevi" fill sizes="(min-width: 1024px) 17vw, 50vw" />
              </div>
              <div className="ptile__body">
                <h3>Retreats &amp; workshops</h3>
                <ul className="plinks">
                  {["Smarana Yoga Retreat", "Human Resonance Lab", "Conscious Calibration"].map((p) => (
                    <li key={p}>
                      <a href={waLink(`Hi Zuna Yoga, I'd like to know more about ${p}.`)} target="_blank" rel="noopener noreferrer">
                        {p} <Arrow size={16} />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="ptile ptile--list">
              <h3>Teacher trainings</h3>
              <ul className="plinks">
                {["200 Hour YTT", "300 Hour YTT", "500 Hour YTT", "300 Hour Meditation TT"].map((p) => (
                  <li key={p}>
                    <a href="#dates">
                      {p} <Arrow size={16} />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="ptile ptile--split">
              <div className="ptile__img">
                <Image src="/img/prog-online.webp" alt="Students raising their arms above the jungle at Saridevi" fill sizes="(min-width: 1024px) 17vw, 50vw" />
              </div>
              <div className="ptile__body">
                <h3>Online studio</h3>
                <p>Yoga and meditation with Zuna, wherever you are.</p>
                <ul className="plinks">
                  <li>
                    <a href={waLink("Hi Zuna Yoga, I'd like to join the online studio.")} target="_blank" rel="noopener noreferrer">
                      Join the studio <Arrow size={16} />
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ─────────── Why Zuna ─────────── */}
        <section id="why" className="why frame">
          <div className="why__head">
            <Kinetic text="Why train with Zuna Yoga®?" className="h2" />
            <p className="lead" data-reveal>
              Most modern yoga stops at calming the mind. At Zuna Yoga®, that is only the beginning.
            </p>
          </div>
          <WhyPanels />
        </section>

        {/* ─────────── Teachers ─────────── */}
        <section id="teachers" className="teachers frame">
          <figure className="portrait" data-reveal>
            <Image src="/img/team-everett.webp" alt="Everett Newell, founder of Zuna Yoga" fill sizes="(min-width: 1024px) 27vw, 50vw" />
            <figcaption>
              <strong>Everett Newell</strong>
              <span>Founder, master trainer</span>
            </figcaption>
          </figure>
          <figure className="portrait" data-reveal>
            <Image src="/img/team-marion.webp" alt="Marion Tharrey, lead trainer at Zuna Yoga" fill sizes="(min-width: 1024px) 27vw, 50vw" />
            <figcaption>
              <strong>Marion Tharrey</strong>
              <span>Lead trainer, PhD</span>
            </figcaption>
          </figure>
          <div className="teachers__text">
            <Kinetic text="Learn from our lead trainers" className="h2" />
            <p data-reveal>
              Everett Newell founded Zuna Yoga® and developed the Zuna Yoga® Method behind every training, retreat and course.
            </p>
            <p data-reveal>
              Lead trainer Marion Tharrey holds a PhD in Public Health Nutrition and was initiated into the Sri Vidya tradition in 2024.
            </p>
            <div className="videos" data-reveal-group>
              <VideoCard
                src={VIDEOS.inspired}
                thumb="/img/video-inspired.webp"
                title="What inspired you to create Zuna Yoga?"
                label="Watch: why Everett created Zuna"
              />
              <VideoCard
                src={VIDEOS.unique}
                thumb="/img/video-unique.webp"
                title="What makes Zuna Yoga unique?"
                label="Watch: what makes Zuna unique"
              />
            </div>
          </div>
        </section>

        {/* ─────────── Bali ─────────── */}
        <section id="bali" className="bali frame">
          <div className="bali__media">
            <div className="bali__parallax">
              <Pic src="/img/bali.webp" small="/img/bali-1200.webp" alt="Rice terraces and palm trees in the morning mist near Mount Batukaru" />
            </div>
          </div>
          <div className="bali__text">
            <Kinetic text="Bali, an illuminating experience" className="h2" />
            <p data-reveal>
              Our Bali home, Saridevi, is a family-run sanctuary in Wongaya Gede, surrounded by rice terraces, jungle and Mount Batukaru.
            </p>
            <p data-reveal>
              Eco-conscious and locally rooted, beside Pura Luhur Batukaru, one of Bali&rsquo;s most sacred temples.
            </p>
            <div className="bali__video" data-reveal>
              <VideoCard src={VIDEOS.bali} thumb="/img/video-bali.webp" title="Zuna Yoga teacher training in Bali" label="Watch: a training at Saridevi" />
            </div>
          </div>
        </section>

        {/* ─────────── Stories ─────────── */}
        <section id="stories" className="stories frame">
          <div className="stories__head">
            <Kinetic text="The impact of Zuna Yoga® lives in the experiences of our students" className="h2" />
            <p data-reveal>
              <span className="stars" aria-hidden="true">
                {[0, 1, 2, 3, 4].map((s) => (
                  <Star key={s} size={16} />
                ))}
              </span>
              Five-star reviews on Google
            </p>
          </div>
          <div className="rail" aria-label="Google reviews">
            {rows.map((row, r) => (
              <div key={r} className={`rail__row${r % 2 ? " rail__row--rev" : ""}`}>
                {[0, 1].map((copy) => (
                  <div key={copy} className="rail__track" aria-hidden={copy === 1 ? true : undefined}>
                    {row.map((rv) => (
                      <figure key={rv.name} className="review">
                        <blockquote>{rv.text}</blockquote>
                        <figcaption>
                          <span>{rv.name}</span>
                          <span className="stars" role="img" aria-label="5 out of 5 stars">
                            {[0, 1, 2, 3, 4].map((s) => (
                              <Star key={s} />
                            ))}
                          </span>
                        </figcaption>
                      </figure>
                    ))}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </section>

        {/* ─────────── Dates (last section, shares the screen with the footer) ─────────── */}
        <section id="dates" className="dates frame frame--last">
          <div className="dates__intro">
            <Kinetic text="Begin your journey in 2027" className="h2" />
            <p data-reveal>
              Join a global community dedicated to intelligent movement, conscious breath and inner mastery.
            </p>
            <div data-reveal>
              <a href={WHATSAPP} className="btn btn--gold" target="_blank" rel="noopener noreferrer">
                <WhatsApp /> Apply on WhatsApp
              </a>
            </div>
          </div>
          <div className="board" data-reveal-group>
            {DATES.map((d) => (
              <a
                key={d.when + d.program}
                className="date"
                href={waLink(`Hi Zuna Yoga, I'm interested in the ${d.program}, ${d.when} 2027 in ${d.place}.`)}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="date__bg" aria-hidden="true">
                  <Image src={d.img} alt="" fill sizes="22vw" loading="lazy" />
                </span>
                <span className="date__when">{d.when}</span>
                <span className="date__what">{d.program}</span>
                <span className="date__where">{d.place}</span>
                <span className="date__offer">{d.offer}</span>
              </a>
            ))}
          </div>
        </section>
      </main>

      <footer className="ftr">
        <div className="ftr__top">
          <a href="#home" className="ftr__logo" aria-label="Zuna Yoga, back to top">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo.svg" alt="Zuna Yoga" width={135} height={46} loading="lazy" />
          </a>
          <nav className="ftr__nav" aria-label="Footer">
            <ul>
              {NAV.map((n) => (
                <li key={n.id}>
                  <a href={`#${n.id}`}>{n.label}</a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="social">
            {SOCIAL.map((s) => {
              const Icon = socialIcon[s.label];
              return (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={`Zuna Yoga on ${s.label}`}>
                  <Icon />
                </a>
              );
            })}
          </div>
        </div>
        <div className="ftr__bottom">
          <div className="ftr__badges">
            <Image src="/img/rys200.webp" alt="Yoga Alliance RYS 200" width={44} height={44} />
            <Image src="/img/rys300.webp" alt="Yoga Alliance RYS 300" width={44} height={44} />
            <span>© 2026 Zuna Yoga®. All rights reserved.</span>
          </div>
          <a href={WHATSAPP} target="_blank" rel="noopener noreferrer">
            WhatsApp +62 811 3960 1528
          </a>
        </div>
      </footer>

      <FooterHeight />
      <Motion />
    </>
  );
}
