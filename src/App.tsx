import { useEffect, useRef, useState } from 'react';
import Can, { FLAVOURS } from './components/Can';

import heroCitrus from './assets/photos/hero-citrus.jpg';
import citrusBranch from './assets/photos/citrus-branch.jpg';
import leavesSun from './assets/photos/leaves-sun.jpg';
import leavesClose from './assets/photos/leaves-close.jpg';
import orangeSlices from './assets/photos/orange-slices.jpg';
import dinnerWoods from './assets/photos/dinner-woods.jpg';
import dinnerEvening from './assets/photos/dinner-evening.jpg';
import forest from './assets/photos/forest.jpg';
import palm from './assets/photos/palm.jpg';
import hibiscus from './assets/photos/hibiscus.jpg';
import bloodOrange from './assets/photos/blood-orange.jpg';
import ginger from './assets/photos/ginger.jpg';
import pineapple from './assets/photos/pineapple.jpg';
import lemongrass from './assets/photos/lemongrass.jpg';
import baobab from './assets/photos/baobab.jpg';
import tamarind from './assets/photos/tamarind.jpg';
import kola from './assets/photos/kola.jpg';

const AGE_KEY = 'oaken-age-confirmed';

type AgeState = 'pending' | 'confirmed' | 'declined';

function AgeGate({
  state,
  onConfirm,
  onDecline,
  onBack,
}: {
  state: AgeState;
  onConfirm: () => void;
  onDecline: () => void;
  onBack: () => void;
}) {
  const primaryRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    primaryRef.current?.focus();
  }, [state]);

  return (
    <div className="agegate" role="dialog" aria-modal="true" aria-labelledby="agegate-title">
      <img className="agegate__bg" src={heroCitrus} alt="" aria-hidden="true" />
      <div className="agegate__veil" aria-hidden="true" />
      <div className="agegate__panel">
        <p className="agegate__wordmark">OAKEN</p>
        <p className="agegate__descriptor">Botanical Sparkling</p>
        {state === 'declined' ? (
          <>
            <h1 id="agegate-title" className="agegate__title">
              Come back when the time is <em>right.</em>
            </h1>
            <p className="agegate__copy">
              OAKEN is a botanical sparkling alcoholic beverage, made for adults of
              legal drinking age. Thank you for stopping by. We hope to welcome you
              another time.
            </p>
            <div className="agegate__actions">
              <button ref={primaryRef} type="button" className="btn btn--cream" onClick={onBack}>
                Go back
              </button>
            </div>
          </>
        ) : (
          <>
            <h1 id="agegate-title" className="agegate__title">
              Are you of legal <em>drinking age?</em>
            </h1>
            <p className="agegate__copy">
              OAKEN is a botanical sparkling alcoholic beverage. Please confirm that
              you are of legal drinking age in your place of residence to enter.
            </p>
            <div className="agegate__actions">
              <button ref={primaryRef} type="button" className="btn btn--cream" onClick={onConfirm}>
                I am of legal drinking age
              </button>
              <button type="button" className="btn btn--ghost-light" onClick={onDecline}>
                I am not yet
              </button>
            </div>
          </>
        )}
        <p className="agegate__note">Please enjoy OAKEN responsibly.</p>
      </div>
    </div>
  );
}

const NAV_LINKS = [
  { label: 'Our Story', href: '#story' },
  { label: 'Botanicals', href: '#botanicals' },
  { label: 'The Collection', href: '#collection' },
  { label: 'Contact', href: '#contact' },
];

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open ]);

  return (
    <header className={`nav ${scrolled ? 'nav--scrolled' : ''} ${open ? 'nav--open' : ''}`}>
      <div className="nav__inner">
        <a className="nav__wordmark" href="#top" aria-label="OAKEN, back to top">
          OAKEN
        </a>
        <nav className="nav__links" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
        <div className="nav__right">
          <a className="nav__cta" href="#join">
            Join the List
          </a>
          <button
            type="button"
            className="nav__toggle"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>
      <div id="mobile-menu" className="nav__mobile" hidden={!open}>
        <nav aria-label="Mobile">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
              {link.label}
            </a>
          ))}
          <a href="#join" className="nav__mobile-cta" onClick={() => setOpen(false)}>
            Join the List
          </a>
        </nav>
        <p className="nav__mobile-note">Botanical Sparkling. Coming soon.</p>
      </div>
    </header>
  );
}

function Hero() {
  const bgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        if (bgRef.current) {
          bgRef.current.style.transform = `translateY(${window.scrollY * 0.22}px) scale(1.12)`;
        }
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="hero__media" aria-hidden="true">
        <img ref={bgRef} src={heroCitrus} alt="" />
        <div className="hero__veil" />
      </div>
      <div className="hero__inner">
        <div className="hero__copy">
          <p className="eyebrow eyebrow--light reveal">Introducing OAKEN</p>
          <h1 id="hero-title" className="hero__title reveal">
            Nature, with a little <em>sparkle.</em>
          </h1>
          <p className="hero__sub reveal">
            Meet a different kind of refreshment. Fruit, botanicals and a little
            curiosity, brought together in a sparkling new drinking experience.
          </p>
          <div className="hero__actions reveal">
            <a className="btn btn--cream" href="#collection">
              Explore OAKEN
            </a>
            <a className="btn btn--ghost-light" href="#botanicals">
              Our Botanicals
            </a>
          </div>
        </div>
        <div className="hero__cans reveal" aria-hidden="false">
          <Can flavour={FLAVOURS[0]} className="hero__can hero__can--side" />
          <Can flavour={FLAVOURS[1]} className="hero__can hero__can--lead" />
          <Can flavour={FLAVOURS[2]} className="hero__can hero__can--side" />
        </div>
      </div>
      <a className="hero__scroll" href="#intro" aria-label="Scroll to discover OAKEN">
        <span>Discover</span>
        <span className="hero__scroll-line" aria-hidden="true" />
      </a>
    </section>
  );
}

const PRINCIPLES = [
  {
    n: '01',
    title: 'Real Inspiration',
    copy: 'Nature has always been our greatest source of inspiration.',
    img: leavesClose,
    alt: 'Sunlight through fresh green botanical leaves, close up',
  },
  {
    n: '02',
    title: 'Unexpected Combinations',
    copy: 'Familiar ingredients. Unexpected possibilities.',
    img: orangeSlices,
    alt: 'Halved oranges with green leaves arranged on a wooden surface',
  },
  {
    n: '03',
    title: 'Made to Be Shared',
    copy: 'Good flavours make good moments.',
    img: dinnerWoods,
    alt: 'Adults sharing a long outdoor table among trees in warm light',
  },
];

const INGREDIENTS = [
  { name: 'Hibiscus', img: hibiscus, alt: 'A deep red hibiscus flower in bloom against green leaves', span: 'wide' },
  { name: 'Blood Orange', img: bloodOrange, alt: 'Sliced blood oranges showing deep red flesh', span: '' },
  { name: 'Ginger', img: ginger, alt: 'Fresh ginger roots, close up', span: '' },
  { name: 'Pineapple', img: pineapple, alt: 'A whole pineapple with its spiky crown on dark stone', span: 'tall' },
  { name: 'Lemongrass', img: lemongrass, alt: 'Fresh lemongrass stalks tied with twine, with cut pieces', span: '' },
  { name: 'Baobab', img: baobab, alt: 'A baobab fruit hanging from a branch among green leaves', span: 'wide' },
  { name: 'Tamarind', img: tamarind, alt: 'Tamarind pods piled in a woven basket', span: '' },
  { name: 'Kola', img: kola, alt: 'A small pile of kola nuts', span: 'wide' },
];

type FormState =
  | { kind: 'idle' }
  | { kind: 'sending' }
  | { kind: 'success' }
  | { kind: 'error'; message: string }
  | { kind: 'unconnected' };

function WaitlistForm() {
  const [email, setEmail] = useState('');
  const [state, setState] = useState<FormState>({ kind: 'idle' });
  const endpoint = import.meta.env.VITE_WAITLIST_ENDPOINT?.trim();

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    const value = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      setState({ kind: 'error', message: 'Please enter a valid email address.' });
      return;
    }
    if (!endpoint) {
      // No backend is connected yet. Say so plainly rather than faking a signup.
      setState({ kind: 'unconnected' });
      return;
    }
    setState({ kind: 'sending' });
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: value }),
      });
      if (!response.ok) throw new Error(`Request failed with ${response.status}`);
      setState({ kind: 'success' });
      setEmail('');
    } catch {
      setState({
        kind: 'error',
        message: 'Something went wrong and your email was not saved. Please try again.',
      });
    }
  }

  if (state.kind === 'success') {
    return (
      <p className="form__success" role="status">
        You are on the list. Welcome to OAKEN. We will be in touch as launch draws near.
      </p>
    );
  }

  return (
    <form className="form" onSubmit={onSubmit} noValidate>
      <label className="form__label" htmlFor="waitlist-email">
        Email address
      </label>
      <div className="form__row">
        <input
          id="waitlist-email"
          type="email"
          name="email"
          autoComplete="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (state.kind === 'error' || state.kind === 'unconnected') {
              setState({ kind: 'idle' });
            }
          }}
          aria-invalid={state.kind === 'error'}
          aria-describedby="waitlist-status"
        />
        <button type="submit" className="btn btn--forest" disabled={state.kind === 'sending'}>
          {state.kind === 'sending' ? 'Joining...' : 'Join the OAKEN List'}
        </button>
      </div>
      <div id="waitlist-status" aria-live="polite">
        {state.kind === 'error' && (
          <p className="form__error" role="alert">
            {state.message}
          </p>
        )}
        {state.kind === 'unconnected' && (
          <p className="form__notice" role="status">
            Our list is not connected just yet, so your email has not been saved.
            Please check back soon. Something good is growing.
          </p>
        )}
      </div>
      <p className="form__fine">
        Launch updates and first looks only. No noise, and you can leave the list at
        any time.
      </p>
    </form>
  );
}

function PolicyDialog({
  kind,
  onClose,
}: {
  kind: 'privacy' | 'terms' | null;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (kind && !dialog.open) dialog.showModal();
    if (!kind && dialog.open) dialog.close();
  }, [kind]);

  return (
    <dialog
      ref={ref}
      className="policy"
      aria-labelledby="policy-title"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === ref.current) onClose();
      }}
    >
      <button type="button" className="policy__close" onClick={onClose} aria-label="Close">
        ×
      </button>
      <h2 id="policy-title">{kind === 'terms' ? 'Terms' : 'Privacy Policy'}</h2>
      {kind === 'terms' ? (
        <>
          <p>
            OAKEN is currently in development and not yet available for purchase.
            Nothing on this site is an offer to sell alcohol, and product concepts
            shown here may change before launch.
          </p>
          <p>
            Full terms will be published here at launch. This site is intended for
            adults of legal drinking age only. Please enjoy OAKEN responsibly.
          </p>
        </>
      ) : (
        <>
          <p>
            This pre-launch site does not sell anything and does not ask for payment
            details. If you join the OAKEN list, your email address is used only to
            send launch updates and first looks.
          </p>
          <p>
            A full privacy policy, including how to leave the list and how your
            information is handled, will be published here at launch.
          </p>
        </>
      )}
    </dialog>
  );
}

export default function App() {
  const [age, setAge] = useState<AgeState>(() =>
    sessionStorage.getItem(AGE_KEY) === 'yes' ? 'confirmed' : 'pending',
  );
  const [policy, setPolicy] = useState<'privacy' | 'terms' | null>(null);
  const mainRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = mainRef.current;
    if (!el) return;
    if (age === 'confirmed') {
      el.removeAttribute('inert');
      el.removeAttribute('aria-hidden');
      document.body.style.overflow = '';
    } else {
      el.setAttribute('inert', '');
      el.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = 'hidden';
    }
  }, [age]);

  // Reveal on scroll
  useEffect(() => {
    if (age !== 'confirmed') return;
    const items = document.querySelectorAll('.reveal:not(.is-in)');
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      items.forEach((item) => item.classList.add('is-in'));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
    );
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, [age]);

  // Gentle parallax on the lifestyle photograph
  const lifestyleRef = useRef<HTMLImageElement>(null);
  useEffect(() => {
    if (age !== 'confirmed') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const img = lifestyleRef.current;
        if (!img) return;
        const rect = img.parentElement?.getBoundingClientRect();
        if (!rect) return;
        const progress = (window.innerHeight - rect.top) / (window.innerHeight + rect.height);
        img.style.transform = `translateY(${(progress - 0.5) * 56}px) scale(1.15)`;
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(raf);
    };
  }, [age]);

  return (
    <>
      {age !== 'confirmed' && (
        <AgeGate
          state={age}
          onConfirm={() => {
            sessionStorage.setItem(AGE_KEY, 'yes');
            setAge('confirmed');
          }}
          onDecline={() => setAge('declined')}
          onBack={() => setAge('pending')}
        />
      )}

      <div ref={mainRef}>
        <Nav />
        <main>
          <Hero />

          {/* Brand introduction */}
          <section className="intro" id="intro" aria-labelledby="intro-title">
            <div className="wrap intro__grid">
              <div className="intro__copy">
                <p className="eyebrow reveal">The OAKEN Idea</p>
                <h2 id="intro-title" className="display reveal">
                  Good things <em>grow wild.</em>
                </h2>
                <p className="lede reveal">
                  We believe great drinks begin with interesting ingredients. Inspired
                  by the natural world, OAKEN brings together fruit, herbs, roots and
                  botanicals to create something refreshingly different.
                </p>
                <p className="intro__statement reveal">
                  Thoughtfully inspired by nature. Made for the moments we share.
                </p>
              </div>
              <div className="intro__media reveal">
                <img
                  className="intro__img-main"
                  src={leavesSun}
                  alt="Backlit green leaves glowing in warm sunlight"
                  loading="lazy"
                />
                <img
                  className="intro__img-overlap"
                  src={citrusBranch}
                  alt="Ripe oranges hanging among dark green citrus leaves"
                  loading="lazy"
                />
                <p className="intro__caption">Fruit, leaf and light. Where every blend begins.</p>
              </div>
            </div>
          </section>

          {/* Philosophy */}
          <section className="philosophy" aria-labelledby="philosophy-title">
            <div className="wrap">
              <div className="section-head reveal">
                <p className="eyebrow">The OAKEN Philosophy</p>
                <h2 id="philosophy-title" className="display">
                  Three simple <em>beliefs.</em>
                </h2>
              </div>
              <div className="philosophy__grid">
                {PRINCIPLES.map((item, i) => (
                  <article
                    key={item.n}
                    className={`principle reveal ${i === 1 ? 'principle--offset' : ''}`}
                  >
                    <div className="principle__media">
                      <img src={item.img} alt={item.alt} loading="lazy" />
                    </div>
                    <p className="principle__n">{item.n}</p>
                    <h3>{item.title}</h3>
                    <p>{item.copy}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* Collection */}
          <section className="collection" id="collection" aria-labelledby="collection-title">
            <div className="wrap">
              <div className="section-head section-head--split reveal">
                <div>
                  <p className="eyebrow eyebrow--light">The Botanical Collection</p>
                  <h2 id="collection-title" className="display display--light">
                    Three ways to <em>wander.</em>
                  </h2>
                </div>
                <p className="collection__note">
                  The first collection, currently in development. Flavours and designs
                  are concepts, still being refined before launch.
                </p>
              </div>
              <div className="collection__grid">
                {FLAVOURS.map((flavour, i) => (
                  <article key={flavour.id} className="product reveal">
                    <div
                      className="product__stage"
                      style={{ background: flavour.panel }}
                    >
                      <span className="product__index" aria-hidden="true">
                        0{i + 1}
                      </span>
                      <Can flavour={flavour} className="product__can" />
                    </div>
                    <div className="product__body">
                      <h3>{flavour.name}</h3>
                      <p className="product__ingredients">
                        {flavour.ingredients.join(' · ')}
                      </p>
                      <p>{flavour.description}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* Ingredients */}
          <section className="ingredients" id="botanicals" aria-labelledby="ingredients-title">
            <div className="wrap">
              <div className="section-head section-head--split reveal">
                <div>
                  <p className="eyebrow">The Ingredients</p>
                  <h2 id="ingredients-title" className="display">
                    Rooted in <em>nature.</em>
                  </h2>
                </div>
                <p className="ingredients__lede">
                  From vibrant fruits to aromatic herbs and remarkable botanicals, we
                  find inspiration in ingredients that bring something special to
                  every blend.
                </p>
              </div>
              <ul className="ingredients__grid">
                {INGREDIENTS.map((item) => (
                  <li
                    key={item.name}
                    className={`ingredient reveal ${item.span ? `ingredient--${item.span}` : ''}`}
                  >
                    <img src={item.img} alt={item.alt} loading="lazy" />
                    <span className="ingredient__name">{item.name}</span>
                  </li>
                ))}
              </ul>
              <p className="ingredients__foot reveal">
                Drawn from gardens, groves and markets around the world, including
                subtle African botanical influences, and brought together with
                curiosity.
              </p>
            </div>
          </section>

          {/* Lifestyle */}
          <section className="lifestyle" aria-labelledby="lifestyle-title">
            <div className="lifestyle__media" aria-hidden="true">
              <img ref={lifestyleRef} src={dinnerEvening} alt="" loading="lazy" />
              <div className="lifestyle__veil" />
            </div>
            <div className="wrap lifestyle__inner">
              <p className="eyebrow eyebrow--light reveal">The Feeling</p>
              <h2 id="lifestyle-title" className="display display--light reveal">
                Make room for something <em>different.</em>
              </h2>
              <p className="lifestyle__copy reveal">
                Long afternoons. Good company. New discoveries. A little something
                worth sharing.
              </p>
            </div>
          </section>

          {/* Story */}
          <section className="story" id="story" aria-labelledby="story-title">
            <div className="wrap story__grid">
              <div className="story__media reveal">
                <img
                  src={forest}
                  alt="Golden sunlight streaming through tall forest trees"
                  loading="lazy"
                />
                <img
                  className="story__img-small"
                  src={palm}
                  alt="Palm fronds backlit by bright sunlight"
                  loading="lazy"
                />
              </div>
              <div className="story__copy">
                <p className="eyebrow eyebrow--light reveal">Our Story</p>
                <h2 id="story-title" className="display display--light reveal">
                  A different way to think about <em>drinks.</em>
                </h2>
                <div className="story__text reveal">
                  <p>
                    OAKEN began with a simple curiosity: what happens when you look
                    beyond the ordinary?
                  </p>
                  <p>
                    Inspired by the remarkable flavours found in fruit, herbs, roots
                    and botanicals, we are exploring a different kind of sparkling
                    beverage.
                  </p>
                  <p>
                    One that celebrates interesting ingredients, unexpected
                    combinations and the simple pleasure of discovering something new.
                  </p>
                  <p className="story__signoff">
                    This is OAKEN. And we are just getting started.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Coming soon / signup / contact */}
          <section className="join" id="join" aria-labelledby="join-title">
            <div className="wrap join__grid">
              <div className="join__copy">
                <p className="eyebrow reveal">Coming Soon</p>
                <h2 id="join-title" className="display reveal">
                  Something good is <em>growing.</em>
                </h2>
                <p className="lede reveal">
                  Be among the first to discover OAKEN. Join our list for launch
                  updates, new flavour discoveries and a first look at what is coming.
                </p>
                <div className="reveal">
                  <WaitlistForm />
                </div>
              </div>
              <div className="join__media reveal" id="contact">
                <img
                  src={citrusBranch}
                  alt="Ripe oranges among dark green leaves in warm light"
                  loading="lazy"
                />
                <div className="join__contact">
                  <p className="join__contact-label">Contact</p>
                  <p>
                    For launch enquiries and partnerships, reach us through the list
                    above or on Instagram. Full contact details arrive at launch.
                  </p>
                  <a href="https://instagram.com/" target="_blank" rel="noreferrer">
                    Instagram
                  </a>
                </div>
              </div>
            </div>
          </section>
        </main>

        <footer className="footer">
          <div className="wrap">
            <div className="footer__top">
              <div>
                <p className="footer__wordmark">OAKEN</p>
                <p className="footer__descriptor">Botanical Sparkling</p>
                <p className="footer__line">Stay curious. Stay a little wild.</p>
              </div>
              <nav className="footer__nav" aria-label="Footer">
                <a href="#story">Our Story</a>
                <a href="#botanicals">Botanicals</a>
                <a href="#collection">The Collection</a>
                <a href="#contact">Contact</a>
                <a href="https://instagram.com/" target="_blank" rel="noreferrer">
                  Instagram
                </a>
              </nav>
              <nav className="footer__nav" aria-label="Legal">
                <button type="button" onClick={() => setPolicy('privacy')}>
                  Privacy Policy
                </button>
                <button type="button" onClick={() => setPolicy('terms')}>
                  Terms
                </button>
                <a href="#join">Join the List</a>
              </nav>
            </div>
            <div className="footer__bottom">
              <p>© {new Date().getFullYear()} OAKEN. Botanical Sparkling. All rights reserved.</p>
              <p>
                Please enjoy OAKEN responsibly. For adults of legal drinking age only.
                OAKEN is currently in development and not yet available for purchase.
              </p>
            </div>
          </div>
        </footer>
      </div>

      <PolicyDialog kind={policy} onClose={() => setPolicy(null)} />
    </>
  );
}
