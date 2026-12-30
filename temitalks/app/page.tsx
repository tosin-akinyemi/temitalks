import Photo from "@/components/Photo";
import Logo from "@/components/Logo";
import Clip from "@/components/Clip";
import { site, contact, photos, portfolio, story, action, clipPoster, bookingForm, pullQuote } from "@/content";

export default function Home() {
  return (
    <>
      <header className="top">
        <div className="wrap top-in">
          <a href="#" className="home"><Logo name={site.name} /></a>
          <nav aria-label="Main">
            <a href="#portfolio">Portfolio</a>
            <a href="#story">My story</a>
            <a href="#action">In action</a>
            <a href="#book" className="book">Book now</a>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="hero-text">
            <h1>{site.headline}</h1>
            <p className="role"><span className="rule" aria-hidden="true" />{site.role}</p>
            <p className="intro">{site.intro}</p>
            <ul className="events-list" aria-label="Events I host">
              {site.events.map((e) => <li key={e}>{e}</li>)}
            </ul>
          </div>
          <Photo src={photos.hero} alt="Temi hosting with a microphone" className="hero-photo" label="Your main photo" position="50% 20%" />
        </section>

        <section className="portfolio" id="portfolio">
          <div className="wrap">
            <h2>Portfolio</h2>
            <div className="grid3" style={{ ["--cols" as string]: portfolio.filter((p) => p.photo).length }}>
              {portfolio.filter((p) => p.photo).map((p, i) => (
                <figure key={i}>
                  <Photo src={p.photo} alt={p.title} label="Event photo" />
                  <figcaption><strong>{p.title}</strong>{p.detail ? <span>{p.detail}</span> : null}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section className="story" id="story">
          <div className="wrap story-grid">
            <Photo src={photos.journey} alt="Portrait of Temi" className="story-photo" label="Portrait of you" position="42% 50%" />
            <div className="story-text">
              <h2>My story</h2>
              {story.map((p, i) => <p key={i} className={i === 0 ? "dropcap" : undefined}>{p}</p>)}
              <p className="signature">Temi</p>
            </div>
          </div>
        </section>

        <section className="quote-band" aria-label="A line from Temi">
          <div className="wrap">
            <span className="ornament" aria-hidden="true">✦</span>
            <blockquote>{pullQuote}</blockquote>
          </div>
        </section>

        <section className="action" id="action">
          <div className="wrap">
            <h2>In action</h2>
            <p className="sub">Corporate events, birthdays, dinners, launches and showers.</p>
          </div>
          <div className="wrap strip">
            {action.filter(Boolean).map((src, i) => src.includes("instagram.com")
              ? <div key={i} className="ph reel"><iframe src={`${src.split("?")[0].replace(/\/$/, "")}/embed`} title="Temi hosting, on Instagram" loading="lazy" allowFullScreen scrolling="no" /></div>
              : src.endsWith(".mp4")
              ? <Clip key={i} src={src} poster={clipPoster} />
              : <Photo key={i} src={src} alt="Temi hosting" label="Photo of you hosting" />)}
          </div>
        </section>

        <section className="book-sec" id="book">
          <div className="wrap book-grid">
            <div className="book-text">
              <h2>Let&apos;s plan your event</h2>
              <p>Tell me the date, the kind of event and roughly how many guests, and I&apos;ll get back to you within a day.</p>
              <p className="label">Email me directly</p>
              <a className="mail" href={`mailto:${contact.email}`}>{contact.email}</a>
              <p className="label">Follow along</p>
              <a className="mail" href={contact.instagram} target="_blank" rel="noopener noreferrer">@{contact.instagramHandle} on Instagram</a>
            </div>
            <div className="gform">
              <iframe src={`${bookingForm}?embedded=true`} title="Book TemiTalks" loading="lazy">Loading…</iframe>
              <p className="gform-note">Form not showing? <a href={bookingForm} target="_blank" rel="noopener noreferrer">Open the booking form</a></p>
            </div>
          </div>
        </section>
      </main>

      <footer className="foot">
        <div className="wrap">
          <div className="seal" aria-hidden="true"><span>TT</span></div>
          <p className="big-name">{site.name.toUpperCase()}</p>
          <div className="foot-row">
            <span className="socials">
              {contact.instagram && <a href={contact.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>}
              {contact.tiktok && <a href={contact.tiktok} target="_blank" rel="noopener noreferrer">TikTok</a>}
              {contact.facebook && <a href={contact.facebook} target="_blank" rel="noopener noreferrer">Facebook</a>}
            </span>
            <span>© {Math.max(2027, new Date().getFullYear())} {site.name}</span>
          </div>
        </div>
      </footer>
    </>
  );
}
