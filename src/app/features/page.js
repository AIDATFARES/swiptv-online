import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import Reveal from '@/components/Reveal';
import { CardGrid } from '@/components/Sections';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { features } from '@/data/content';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'SWIPTV | Features: 4K Picture, EPG Guide & 3 Screens';
const description =
  'SWIPTV features: the best IPTV subscription with 50,000+ channels, 200,000+ VOD, 4K and Full HD, an EPG guide, Xtream, M3U and MAG logins and 24/7 support.';
const path = '/features/';

export const metadata = buildMetadata({ title, description, path });

const deep = [
  {
    eyebrow: 'Live TV',
    title: 'Live TV with a guide that is easy to read',
    text: 'Channels are sorted by type and country, each showing its logo and what is on air. Move between sport, news and entertainment with the remote, and pin the channels you love to the top.',
    points: ['50,000+ live channels', 'Now and next in the EPG', 'Favourites and recent channels in most apps'],
    image: '/images/player/sw-abc-morning-show.webp',
    alt: 'SWIPTV player listing local network stations by city, with a breakfast show on air and the guide timeline underneath',
    w: 1920,
    h: 980,
  },
  {
    eyebrow: 'On demand',
    title: '200,000+ VOD titles for when live TV can wait',
    text: 'Films and series sit in sections of their own, with posters and ratings. Episodes follow season order, and most players pick up at the minute you left off.',
    points: ['Movies and complete series', 'Posters, ratings and synopses', 'Resume where you stopped in most apps'],
    image: '/images/player/sw-netflix-4k-series.webp',
    alt: 'SWIPTV 4K series category with rows of posters showing year and rating',
    w: 1920,
    h: 952,
  },
  {
    eyebrow: 'Live sport',
    title: 'Match night, any night of the week',
    text: 'Basketball, hockey, baseball, football and motorsport each have their own groups, and many games get a dedicated channel, so the one you want is quick to reach.',
    points: ['Sports networks and single-game channels', 'Kick-off times shown in the guide', 'Up to 3 screens, so two people can follow different games'],
    image: '/images/player/sw-nba-summer-league.webp',
    alt: 'SWIPTV player with a basketball game on its own channel beside the sports channel list',
    w: 1920,
    h: 946,
  },
];

export default function FeaturesPage() {
  const crumbs = [{ name: 'Features', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Features"
        title="What a SWIPTV subscription includes"
        lead="One SWIPTV plan brings live TV, an on-demand library, a TV guide and a choice of login types. This page shows what each of them means in everyday use, so you know what you get before you compare the [plans](/pricing/)."
      />
      <section className="section" aria-labelledby="all-features-title">
        <div className="container">
          <SectionHead eyebrow="Overview" title="Eight things you get with every SWIPTV plan" id="all-features-title">
            They all come with every [plan](/pricing/), whatever its term or screen count.
          </SectionHead>
          <CardGrid items={features} cols={4} />
        </div>
      </section>

      {deep.map((d, i) => (
        <section key={d.title} className={`section${i % 2 === 0 ? ' section--alt' : ''}`} aria-labelledby={`deep-${i}`}>
          <div className={`container split${i % 2 ? ' split--reverse' : ''}`}>
            <Reveal className="split__media">
              <div className="media-frame">
                <Image src={d.image} alt={d.alt} width={d.w} height={d.h} sizes="(max-width: 900px) 100vw, 560px" unoptimized />
              </div>
            </Reveal>
            <Reveal>
              <span className="eyebrow">{d.eyebrow}</span>
              <h2 id={`deep-${i}`}>{d.title}</h2>
              <p className="lead">{d.text}</p>
              <ul className="check-list">
                {d.points.map((p) => <li key={p}><Icon name="check" /> <span>{p}</span></li>)}
              </ul>
            </Reveal>
          </div>
        </section>
      ))}

      <section className="section section--alt" aria-labelledby="login-title">
        <div className="container">
          <SectionHead eyebrow="Login options" title="Pick how you sign in" id="login-title">
            We send the login that suits your device. The [login types help article](/support/getting-started/#login-types) covers all three.
          </SectionHead>
          <div className="grid grid--3">
            <div className="card card--hover"><div className="icon-badge"><Icon name="lock" /></div><h3>Xtream Codes</h3><p>A server address, a username and a password. It brings in the groups, the EPG and the VOD library together, so most current players favour it.</p></div>
            <div className="card card--hover"><div className="icon-badge"><Icon name="doc" /></div><h3>M3U playlist</h3><p>A single web link that nearly any player can read, including <Link href="/installation/windows/">VLC on a computer</Link>.</p></div>
            <div className="card card--hover"><div className="icon-badge"><Icon name="box" /></div><h3>MAG portal</h3><p>Made for MAG set-top boxes and tied to the box’s MAC address. The <Link href="/installation/mag/">MAG guide</Link> shows where it goes.</p></div>
          </div>
        </div>
      </section>

      <CtaBand
        title="See every feature on your own TV"
        text="Ask for a [free trial](/free-trial/) or jump straight to the plans."
        primary={{ href: '/pricing/', label: 'Pick my plan' }}
        whatsappMessage={whatsappMessages.freeTrial}
        whatsappLabel="Start a free trial"
      />
    </>
  );
}
