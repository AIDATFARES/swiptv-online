import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import { CardGrid } from '@/components/Sections';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { highlights } from '@/data/content';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'SWIPTV | About Us: the IPTV Team Behind SW IPTV';
const description =
  'SWIPTV, also written SW IPTV: who runs this IPTV service and how it works, with 50,000+ channels, 200,000+ VOD titles in 4K and 24/7 WhatsApp support.';
const path = '/about-us/';

export const metadata = buildMetadata({ title, description, path, absoluteTitle: true });

const values = [
  { icon: 'doc', title: 'Nothing hidden', text: 'Prices, install guides and [policies](/terms-of-service/) are public, so you can decide with the facts in front of you.' },
  { icon: 'devices', title: 'Hardware you own', text: 'SWIPTV plays on [devices you already have](/devices/), from a Fire TV Stick to a MacBook.' },
  { icon: 'guide', title: 'A guide for each device', text: 'Every [install guide](/installation/) covers a single device, so you read only the steps that matter to you.' },
  { icon: 'chat', title: 'Replies from people', text: 'Your message goes to a team member who looks at your actual setup. Begin on the [contact page](/contact/).' },
];

export default function AboutPage() {
  const crumbs = [{ name: 'About us', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description, type: 'AboutPage' }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="About us"
        title="About SWIPTV"
        lead="SWIPTV (also typed SW IPTV or Swiptv) is a [4K IPTV service](/features/) for people who want live TV, sport and films when it suits them, without a cable contract, a dish or any technical know-how."
      />

      <section className="section">
        <div className="container split">
          <div className="split__media">
            <div className="media-frame">
              <Image src="/images/hero-couple-evening.webp" alt="A couple on a sofa watching a big wall TV in the evening, the kind of night a SWIPTV IPTV subscription is made for" width={2560} height={1707} sizes="(max-width: 900px) 100vw, 560px" />
            </div>
          </div>
          <div className="prose">
            <h2>What SWIPTV does</h2>
            <p>
              We bring live channels and an on-demand library to you over your home internet, in up to 4K. You install a player on a <Link href="/devices/">device you already own</Link>, type in the login we send, and the full line-up appears sorted by type and country.
            </p>
            <h2>Why we built it this way</h2>
            <p>
              Hardly any home watches on one screen any more. The match is in the living room, someone follows a series on a tablet and the news runs on a phone. SWIPTV is designed around that: <Link href="/pricing/">plans you can read at a glance</Link>, a <Link href="/free-trial/">free trial</Link> before you commit and support that never assumes you know what an M3U link is.
            </p>
          </div>
        </div>
      </section>

      <section className="specs" aria-label="SWIPTV in numbers">
        <ul className="specs__list">
          {highlights.map((h) => (
            <li key={h.label}>
              <Icon name={h.icon} />
              <span><strong>{h.value}</strong> <span>{h.label}</span></span>
            </li>
          ))}
        </ul>
      </section>

      <section className="section section--alt">
        <div className="container">
          <SectionHead eyebrow="How we work" title="Four principles behind the service" />
          <CardGrid items={values} cols={4} />
        </div>
      </section>

      <section className="section">
        <div className="container prose">
          <h2>Built for the USA, Canada and Europe</h2>
          <p>
            SWIPTV is aimed at viewers in the USA, Canada and Europe. The line-up holds national and local channels from those regions, plus packages from the rest of the world. After something particular? Look at the <Link href="/channels/">channels page</Link> or send us your wish list.
          </p>
          <h2>A panel for resellers</h2>
          <p>
            Independent sellers can offer SWIPTV to their own customers through the <Link href="/reseller/">reseller program</Link>, using a personal panel and credit packs they price themselves.
          </p>
          <h2>Respect for rights holders</h2>
          <p>
            We publish a <Link href="/dmca/">copyright policy</Link> and act on valid notices from rights holders.
          </p>
          <div className="btn-row" style={{ marginTop: 32 }}>
            <Link href="/pricing/" className="btn btn--primary">Compare the plans <Icon name="arrow" /></Link>
            <Link href="/faq/" className="btn btn--secondary">Browse the FAQ</Link>
          </div>
        </div>
      </section>

      <CtaBand title="Want a word with the SWIPTV team?" text="Write to us on WhatsApp before you buy. Many answers already sit in the [FAQ](/faq/)." whatsappMessage={whatsappMessages.general} />
    </>
  );
}
