import Link from 'next/link';
import { notFound } from 'next/navigation';
import Icon from '@/components/Icon';
import FaqAccordion from '@/components/FaqAccordion';
import WhatsAppButton from '@/components/WhatsAppButton';
import { CtaBand, JsonLd, PageHero, RichText } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { getGuide, guides } from '@/data/guides';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, faqLd, graph, howToLd, plainText, webPageLd } from '@/lib/jsonld';

/** Per-device meta descriptions (unique per guide). */
const guideMeta = {
  firestick: 'SWIPTV on Firestick and Fire TV: get a player from the Amazon Appstore, log in and watch 50,000+ channels in up to 4K, with short steps and 24/7 WhatsApp help.',
  'android-tv': 'SWIPTV on Android TV and Google TV: add a player from Google Play, enter your login and stream live TV and 200,000+ VOD titles on the big screen.',
  'samsung-tv': 'SWIPTV on a Samsung Smart TV with no extra box: pick a player in Samsung Apps, link your playlist and enjoy 4K channels with the EPG guide.',
  'lg-tv': 'SWIPTV on an LG webOS TV: install a player, connect your playlist and stream live sport, news and films with no extra hardware. Quick fixes included.',
  'apple-tv': 'SWIPTV on Apple TV: get a player from the App Store, sign in with the Siri Remote and watch live channels and 4K movies on tvOS.',
  mag: 'SWIPTV on a MAG box: send the MAC address, enter the portal URL, restart and the channel list loads with the EPG guide. Error fixes included.',
  iphone: 'SWIPTV on iPhone and iPad: install a player, sign in and take live TV and series along, then AirPlay to the TV at home. A quick setup.',
  android: 'SWIPTV on Android phones and tablets: add a Google Play player, sign in and watch live TV and films anywhere, or cast to your TV with one tap.',
  windows: 'SWIPTV on a Windows PC: use a Microsoft Store player or VLC with your M3U link for live TV and 4K movies. Steps and fixes for common errors.',
  mac: 'SWIPTV on a Mac: make a MacBook or iMac your TV with a native player or VLC, 50,000+ live channels and a 200,000+ title VOD library.',
};

const guideTitle = (name) => {
  const long = `SWIPTV | How to Install IPTV on ${name}`;
  return long.length <= 60 ? long : `SWIPTV | IPTV on ${name}`;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return guides.map((g) => ({ device: g.slug }));
}

export async function generateMetadata({ params }) {
  const { device } = await params;
  const g = getGuide(device);
  if (!g) return {};
  return buildMetadata({
    title: guideTitle(g.device.seoName || g.device.name),
    description: guideMeta[g.device.slug] || `SWIPTV setup guide for ${g.device.seoName || g.device.name}: add a player, enter your login and start watching, with 24/7 WhatsApp help.`,
    path: `/installation/${g.slug}/`,
  });
}

export default async function GuidePage({ params }) {
  const { device } = await params;
  const g = getGuide(device);
  if (!g) notFound();
  const path = `/installation/${g.slug}/`;
  const crumbs = [
    { name: 'Install guides', path: '/installation/' },
    { name: g.device.name, path },
  ];
  const related = g.related.map(getGuide).filter(Boolean);

  return (
    <>
      <JsonLd
        data={graph(
          webPageLd({ path, name: g.title, description: plainText(g.intro) }),
          breadcrumbLd(crumbs),
          howToLd(g),
          faqLd(g.faq),
        )}
      />
      <PageHero breadcrumbs={crumbs} eyebrow="Install guide" title={g.title} lead={g.intro}>
        <div className="btn-row">
          <a href="#steps" className="btn btn--primary">Go to the steps</a>
          <WhatsAppButton message={whatsappMessages.installation(g.device.name)} variant="outline">
            Ask for live help on WhatsApp
          </WhatsAppButton>
        </div>
      </PageHero>

      <section className="section">
        <div className="container guide-layout">
          <div>
            <div className="guide-section">
              <h2>Before you start</h2>
              <ul className="req-list">
                {g.requirements.map((r) => (
                  <li key={r}><Icon name="check" /> {r}</li>
                ))}
              </ul>
            </div>

            <div className="guide-section" id="steps">
              <h2>Installing SWIPTV on {g.device.short}</h2>
              <ol className="step-list">
                {g.steps.map((s) => (
                  <li key={s.title}>
                    <h3>{s.title}</h3>
                    <p><RichText text={s.body} /></p>
                  </li>
                ))}
              </ol>
            </div>

            <div className="guide-section">
              <h2>{g.device.short} troubleshooting</h2>
              <div className="grid" style={{ gap: 14 }}>
                {g.troubleshooting.map((t) => (
                  <div key={t.q} className="card" style={{ padding: 22 }}>
                    <h3 style={{ fontSize: '1.02rem' }}>{t.q}</h3>
                    <p><RichText text={t.a} /></p>
                  </div>
                ))}
              </div>
            </div>

            <div className="guide-section">
              <h2>{g.device.short} FAQ</h2>
              <FaqAccordion items={g.faq} defaultOpen={-1} />
            </div>
          </div>

          <aside className="guide-aside" aria-label="Guide navigation">
            <div className="card">
              <p className="heading-style guide-aside__title">Want some help?</p>
              <p style={{ marginBottom: 16 }}>Send your device model and a photo of the screen, or look through the <Link href="/support/">support centre</Link>.</p>
              <WhatsAppButton message={whatsappMessages.installation(g.device.name)} block size="sm">
                Chat on WhatsApp
              </WhatsAppButton>
            </div>
            {related.length > 0 && (
              <div className="card">
                <p className="heading-style guide-aside__title">Similar devices</p>
                <ul>
                  {related.map((r) => (
                    <li key={r.slug}><Link href={`/installation/${r.slug}/`}>{r.device.name}</Link></li>
                  ))}
                </ul>
              </div>
            )}
            <div className="card">
              <p className="heading-style guide-aside__title">Also useful</p>
              <ul>
                <li><Link href="/devices/">Supported devices</Link></li>
                <li><Link href="/pricing/">Pricing</Link></li>
                <li><Link href="/faq/">FAQ</Link></li>
                <li><Link href="/support/getting-started/#login-types">Xtream, M3U and MAG logins</Link></li>
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <CtaBand
        title={`Ready to stream on ${g.device.short}?`}
        text="Choose a [SWIPTV plan](/pricing/) or [ask for a free trial](/free-trial/). Your login arrives on WhatsApp once the line is active."
        whatsappMessage={whatsappMessages.installation(g.device.name)}
        whatsappLabel="Message SWIPTV"
      />
    </>
  );
}
