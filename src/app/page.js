import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import Pricing from '@/components/Pricing';
import FaqAccordion from '@/components/FaqAccordion';
import WhatsAppButton from '@/components/WhatsAppButton';
import Reveal from '@/components/Reveal';
import CategoryExplorer from '@/components/CategoryExplorer';
import ScreenGallery from '@/components/ScreenGallery';
import PosterStrip from '@/components/PosterStrip';
import { DeviceGrid, PostCard, Steps } from '@/components/Sections';
import { CtaBand, JsonLd, RichText, SectionHead } from '@/components/ui';
import { facts, whatsappMessages } from '@/config/site';
import { highlights, promises } from '@/data/content';
import { homeFaq } from '@/data/faq';
import { posts } from '@/data/blog';
import { resellerConfig } from '@/config/pricing';
import { formatMoney, lowestPlanPrice } from '@/lib/pricing';
import { buildMetadata } from '@/lib/seo';
import { faqLd, graph, serviceLd, webPageLd } from '@/lib/jsonld';

const homeFrom = formatMoney(lowestPlanPrice(1));
const title = 'SWIPTV | Watch Live Sport, Films & Series in 4K with IPTV';
const description =
  'SWIPTV (also typed SW IPTV): the best IPTV subscription and #1 IPTV service with 50,000+ channels, 200,000+ VOD in 4K, a free trial and 24/7 support.';

export const metadata = buildMetadata({ title, description, path: '/' });

export default function HomePage() {
  const packs = resellerConfig.packages;

  return (
    <>
      <JsonLd data={graph(webPageLd({ path: '/', name: title, description }), serviceLd(), faqLd(homeFaq))} />

      {/* Hero: full-width evening-at-home photo, dark overlay, centred copy */}
      <section className="lu-hero" aria-labelledby="hero-title">
        <Image
          src="/images/hero-couple-evening.webp"
          alt="A couple on a sofa in a brick-wall loft watching a big wall TV, enjoying a SWIPTV IPTV subscription"
          fill
          sizes="100vw"
          priority
          unoptimized
          className="lu-hero__img"
        />
        <div className="lu-hero__shade" aria-hidden="true" />
        <div className="container lu-hero__inner">
          <p className="mi-hero__pill">
            <b>4K</b> {homeFrom ? `plans from ${homeFrom}` : 'IPTV by SWIPTV'}
          </p>
          <h1 id="hero-title">
            SWIPTV is the IPTV subscription for a night in front of the big screen
          </h1>
          <p className="lead">
            Looking for the best IPTV subscription? SWIPTV (also typed SW IPTV) streams <Link href="/channels/">50,000+ live channels</Link> and 200,000+ VOD movies and series to the <Link href="/devices/">TV, stick or phone you already have</Link>, in up to 4K, on servers with 99.9% uptime. Each device has a <Link href="/installation/">setup guide</Link>, and a free trial lets you test it all before paying.
          </p>
          <div className="btn-row btn-row--center">
            <Link href="/pricing/" className="btn btn--primary btn--lg">
              Compare plans <Icon name="arrow" />
            </Link>
            {facts.freeTrial && (
              <WhatsAppButton message={whatsappMessages.freeTrial} size="lg" variant="outline">
                Get a free trial
              </WhatsAppButton>
            )}
          </div>
        </div>
      </section>

      {/* Facts strip (the only section between hero and plans) */}
      <section className="specs" aria-label="SWIPTV at a glance">
        <ul className="specs__list">
          {highlights.map((h) => (
            <li key={h.label}>
              <Icon name={h.icon} />
              <span><strong>{h.value}</strong> <span>{h.label}</span></span>
            </li>
          ))}
        </ul>
      </section>

      {/* Plans: three separate cards */}
      <section className="section" id="plans" aria-labelledby="plans-title">
        <div className="container">
          <SectionHead eyebrow="IPTV plans & prices" title="Which SWIPTV plan fits your home?" id="plans-title">
            All plans share the same [channel line-up](/channels/), the VOD library, 4K and Full HD, the EPG guide and [24/7 support](/support/). Choose 3, 6 or 12 months, and note that the longer the term, the lower the monthly cost.
          </SectionHead>
          <Pricing />
          <div className="grid grid--4 promises">
            {promises.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.05} className="promise">
                <Icon name={p.icon} />
                <div>
                  <h3>{p.title}</h3>
                  <p><RichText text={p.text} /></p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Player screenshot showcase */}
      <section className="section section--alt" aria-labelledby="gallery-title">
        <div className="container">
          <SectionHead eyebrow="Real player interface & 4K feeds" title="SWIPTV inside a real player app" id="gallery-title">
            Genuine captures from a player app: live sport beside its schedule, network and local stations, premium drama, films and full series. It all comes with one [SWIPTV plan](/pricing/), and the [channels page](/channels/) shows how it is grouped.
          </SectionHead>
          <ScreenGallery />
          <div className="gallery-cta">
            <div>
              <p className="gallery-cta__title">Fancy this on your own screen?</p>
              <p>Look at the <Link href="/pricing/">plans</Link>, check your <Link href="/devices/">device</Link> or ask whether your favourite channel is in.</p>
            </div>
            <div className="btn-row">
              <Link href="/pricing/" className="btn btn--primary">See prices <Icon name="arrow" /></Link>
              <WhatsAppButton message={whatsappMessages.channels} variant="outline">Ask about a channel</WhatsAppButton>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="section" aria-labelledby="how-title">
        <div className="container">
          <SectionHead eyebrow="How it works" title="Three steps from order to first channel" id="how-title">
            No engineer, no dish and no box to rent. A [supported device](/devices/) and a home internet line are all you need.
          </SectionHead>
          <Steps />
        </div>
      </section>

      {/* Movie and series posters */}
      <section className="section section--tight" aria-labelledby="vod-title">
        <div className="container">
          <SectionHead eyebrow="On demand" title="200,000+ films and series ready when you are" id="vod-title">
            A small taste of the VOD library: new releases, blockbusters, thrillers and family favourites, each with a poster and a short synopsis in your player.
          </SectionHead>
        </div>
        <PosterStrip />
      </section>

      {/* Content sections */}
      <section className="section section--alt" aria-labelledby="cats-title">
        <div className="container">
          <SectionHead eyebrow="What you can watch" title="Live TV and VOD, arranged so you find things quickly" id="cats-title">
            Sport, films, news, family and world TV each have a corner of their own, so tonight’s match or the next episode is a few clicks away.
          </SectionHead>
          <CategoryExplorer />
        </div>
      </section>

      {/* Devices */}
      <section className="section" aria-labelledby="devices-title">
        <div className="container">
          <SectionHead eyebrow="Devices" title="Plays on the screens you already own" id="devices-title">
            SWIPTV runs on [Fire TV Stick](/installation/firestick/), [Samsung](/installation/samsung-tv/) and [LG](/installation/lg-tv/) Smart TVs, [Android TV](/installation/android-tv/), Apple TV, MAG boxes, phones, tablets and computers. Each has its own step-by-step guide.
          </SectionHead>
          <DeviceGrid limit={6} />
          <div className="btn-row" style={{ marginTop: 32 }}>
            <Link href="/devices/" className="btn btn--secondary">Every supported device <Icon name="arrow" /></Link>
            <Link href="/installation/" className="btn btn--ghost">Setup guides</Link>
          </div>
        </div>
      </section>

      {/* Reseller teaser */}
      <section className="section section--alt" aria-labelledby="resell-title">
        <div className="container">
          <div className="resell-teaser">
            <div>
              <span className="eyebrow">For resellers</span>
              <h2 id="resell-title">Start an IPTV business with SWIPTV</h2>
              <p className="lead">
                Buy credits in bulk, open client lines in your own panel and set your own prices. One credit covers one month of one connection, and packs begin at {packs[0].credits} credits for {formatMoney(packs[0].price)}.
              </p>
              <div className="btn-row">
                <Link href="/reseller/" className="btn btn--primary">See the reseller program <Icon name="arrow" /></Link>
                <WhatsAppButton message={whatsappMessages.resellerDemo} variant="outline">Ask for a panel demo</WhatsAppButton>
              </div>
            </div>
            <ul className="resell-teaser__list">
              <li><Icon name="panel" /> <span><strong>A personal panel</strong> to open, renew and follow client lines</span></li>
              <li><Icon name="coins" /> <span><strong>Credit packs</strong> of {packs[0].credits} to {packs[packs.length - 1].credits} credits</span></li>
              <li><Icon name="calc" /> <span><strong>A margin calculator</strong> on the <Link href="/reseller/">reseller page</Link></span></li>
              <li><Icon name="chat" /> <span><strong>A WhatsApp line</strong> direct to the SWIPTV team</span></li>
            </ul>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section" aria-labelledby="faq-title">
        <div className="container faq-split">
          <div className="faq-split__aside">
            <SectionHead eyebrow="FAQ" title="What people ask before subscribing" id="faq-title">
              Brief answers to the most common questions. The [full FAQ](/faq/) and the [support centre](/support/) go further.
            </SectionHead>
            <div className="faq-foot">
              <p>Another question?</p>
              <WhatsAppButton message={whatsappMessages.general} variant="outline">Write to the team</WhatsAppButton>
            </div>
          </div>
          <FaqAccordion items={homeFaq} />
        </div>
      </section>

      {/* Blog */}
      <section className="section section--alt" aria-labelledby="blog-title">
        <div className="container">
          <SectionHead eyebrow="From the blog" title="Two in-depth reads before you buy" id="blog-title">
            Detailed, practical articles by the SWIPTV team. Everything is on the [blog](/blog/).
          </SectionHead>
          <div className="post-grid post-grid--two">
            {posts.slice(0, 2).map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Make tonight your best screen night yet"
        text="Pick a plan now, or [request a free trial](/free-trial/) and judge the picture on your own TV first."
        primary={{ href: '/pricing/', label: 'Choose a SWIPTV plan' }}
        whatsappMessage={whatsappMessages.freeTrial}
        whatsappLabel="Ask for a free trial"
      />
    </>
  );
}
