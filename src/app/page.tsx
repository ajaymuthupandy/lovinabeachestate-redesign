import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import EstateBuilder from "@/components/EstateBuilder";
import VideoPlayer from "@/components/VideoPlayer";
import Gallery from "@/components/Gallery";
import EnquiryForm from "@/components/EnquiryForm";
import HorizontalEvents from "@/components/HorizontalEvents";
import WaveText from "@/components/WaveText";
import { WaveEdge, WaveLines } from "@/components/Wave";
import { EMAIL, experiences, villas } from "@/lib/data";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LodgingBusiness",
  name: "Lovina Beach Estate Bali",
  description: "Three private villas in Lovina, North Bali, with up to 19 bedrooms for family stays, retreats, weddings and celebrations.",
  url: "https://www.lovinabeachestate.com",
  email: EMAIL,
  image: "https://www.lovinabeachestate.com/opengraph-image.jpg",
  numberOfRooms: 19,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Jl Melati, Dencarik",
    addressLocality: "Buleleng",
    addressRegion: "Bali",
    postalCode: "81152",
    addressCountry: "ID",
  },
  sameAs: ["https://www.facebook.com/villalovinabeach"],
};

const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Header />
      <Reveal />
      <main id="top">
        {/* Hero */}
        <section className="hero">
          <div className="hero__media">
            <Image src="/images/heroes/home-hero.avif" alt="Lovina Beach Estate seen from the sea, with a traditional jukung boat" fill priority sizes="100vw" />
          </div>
          <div className="hero__inner wrap">
            <h1 className="hero__title">
              Private Beach Estate <span>in North Bali</span>
            </h1>
            <div className="hero__actions">
              <a href="#villas" className="btn btn--gold">View villas</a>
              <a href="#enquire" className="btn btn--light">Check availability</a>
            </div>
          </div>
          <dl className="hero__facts wrap">
            <div><dd>3</dd><dt>Private villas</dt></div>
            <div><dd>19</dd><dt>Bedrooms</dt></div>
            <div><dd>38</dd><dt>Guests at most</dt></div>
            <div><dd>1</dd><dt>Private beach</dt></div>
          </dl>
          <WaveEdge color="var(--dark)" className="hero__edge" />
        </section>

        {/* The name as a window onto the sunset */}
        <section className="nameband" aria-label="Lovina Beach Estate Bali">
          <p className="nameband__word" aria-hidden="true">Lovina</p>
          <div className="nameband__sub wrap">
            <WaveLines lines={2} height={30} />
            <span>Beach Estate · Bali</span>
            <WaveLines lines={2} height={30} />
          </div>
        </section>

        {/* Estate intro */}
        <section className="intro" id="estate">
          <div className="intro__text">
            <h2 data-reveal>A private estate on the Lovina coast</h2>
            <p data-reveal style={d(80)}>A secluded beachfront property to slow down, gather and celebrate. Book one villa, or combine all three.</p>
            <ul className="ticks">
              {[
                "Direct beach access in Lovina",
                "Three villas, separate or together",
                "Families, retreats, weddings and events",
                "Personal help with planning your stay",
              ].map((t, i) => (
                <li key={t} data-reveal style={d(140 + i * 70)}>{t}</li>
              ))}
            </ul>
          </div>
          <div className="intro__media" data-reveal style={d(120)}>
            <Image src="/images/estate/estate-aerial-day.avif" alt="Aerial view of the estate, its villas, pools and gardens" fill sizes="(max-width: 900px) 100vw, 55vw" />
          </div>
          <dl className="intro__strip">
            {[
              ["2", "Villas on the shore"],
              ["1", "Villa on the hill"],
              ["3", "Private pools"],
            ].map(([n, t], i) => (
              <div key={t} className="intro__fact" data-reveal style={d(200 + i * 80)}>
                <dd>{n}</dd>
                <dt>{t}</dt>
              </div>
            ))}
          </dl>
        </section>

        {/* Villas */}
        <section className="villas" id="villas">
          <WaveEdge color="var(--dark)" />
          <div className="villas__head wrap">
            <h2 data-reveal>Our villas</h2>
            <p data-reveal style={d(80)}>Two on the shore, one on the hill. Each fully private, each with its own pool.</p>
          </div>
          <div className="panels">
            {villas.map((v, i) => (
              <article key={v.id} className="panel" data-reveal style={d(i * 90)}>
                <Image src={v.image} alt={v.full} fill sizes="(max-width: 900px) 100vw, 50vw" />
                <span className="panel__spine" aria-hidden="true">{v.name}</span>
                <div className="panel__body">
                  <h3>{v.name}</h3>
                  <p className="panel__meta">Villa {v.id} · {v.bedrooms} bedrooms · {v.guests} guests</p>
                  <div className="panel__more">
                    <div className="panel__text">
                      <p>{v.line}</p>
                      <a href="#enquire" className="panel__cta" data-choose={v.name}>
                        Enquire about this villa
                      </a>
                    </div>
                    <div className="panel__thumbs">
                      {v.thumbs.map((t) => (
                        <span key={t}><Image src={t} alt="" fill sizes="160px" /></span>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Estate builder */}
        <section className="combos" id="estate-builder">
          <div className="combos__head wrap">
            <h2 data-reveal>Build your estate</h2>
            <p data-reveal style={d(80)}>Tap the villas on the plan to combine them. From four bedrooms to the whole estate.</p>
          </div>
          <div className="wrap">
            <EstateBuilder />
          </div>
        </section>

        {/* Events: a sideways walk along the shore */}
        <section className="events" id="events" data-anchor-self>
          <HorizontalEvents />
        </section>

        {/* Experiences */}
        <section className="days" aria-label="Experiences">
          <WaveEdge color="var(--dark)" />
          <div className="days__head wrap">
            <h2 data-reveal>Days on the north coast</h2>
            <p data-reveal style={d(80)}>Boats, kayaks, beach dinners and spa, arranged by our team.</p>
          </div>
          <WaveText words={experiences.map((x) => x.name)} />
          <div className="marquee">
            <ul className="marquee__track">
              {[...experiences, ...experiences].map((x, i) => (
                <li key={i} aria-hidden={i >= experiences.length}>
                  <span className="marquee__img"><Image src={x.image} alt={i < experiences.length ? x.name : ""} fill sizes="380px" /></span>
                  <span>{x.name}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Video */}
        <section className="film">
          <VideoPlayer id="hKCiCKxoIG4" poster="/images/villas/beachfront-villa/beachfront-villa-beachfront-ocean.avif" />
          <div className="film__text wrap">
            <h2>Discover the estate</h2>
            <p>Three villas, direct sea access and room for every gathering.</p>
          </div>
        </section>

        {/* Gallery */}
        <section className="gallery" id="gallery">
          <WaveEdge color="var(--offwhite)" />
          <div className="gallery__head wrap">
            <h2 data-reveal>A glimpse of the estate</h2>
            <p data-reveal style={d(80)}>Open any photo to see it larger.</p>
          </div>
          <div className="wrap">
            <Gallery />
          </div>
        </section>
      </main>

      {/* Enquiry and footer share one continuous field */}
      <div className="finale">
        <WaveEdge color="var(--dark)" />
        <div className="finale__bg" aria-hidden="true">
          <Image src="/images/heroes/beachfront-estate-hero.avif" alt="" fill sizes="100vw" />
        </div>
        <section className="enquire wrap" id="enquire">
          <div className="enquire__text">
            <h2 data-reveal>Plan your stay</h2>
            <p data-reveal style={d(80)}>Tell us your dates, group size and occasion. We recommend the right villa or combination.</p>
            <dl className="enquire__contact" data-reveal style={d(160)}>
              <div><dt>Email</dt><dd><a href={`mailto:${EMAIL}`}>{EMAIL}</a></dd></div>
              <div><dt>Address</dt><dd>Jl Melati, Dencarik, Buleleng, Bali 81152, Indonesia</dd></div>
            </dl>
          </div>
          <div data-reveal style={d(120)}>
            <EnquiryForm />
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
}
