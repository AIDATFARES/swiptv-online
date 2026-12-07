import Link from 'next/link';
import Icon from '@/components/Icon';
import FaqAccordion from '@/components/FaqAccordion';
import Reveal from '@/components/Reveal';
import WhatsAppButton from '@/components/WhatsAppButton';
import { PackPicker, ProfitCalculator } from '@/components/ResellerTools';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { resellerConfig } from '@/config/pricing';
import { whatsappMessages } from '@/config/site';
import { resellerFaq } from '@/data/faq';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, faqLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'SWIPTV | IPTV Reseller Panel & Credit Packs from $399';
const description =
  'SWIPTV reseller program: credit packs from $399, your own panel and your own prices. Resell the best IPTV subscription with 50,000+ channels in 4K.';
const path = '/reseller/';

export const metadata = buildMetadata({ title, description, path });

const panelFeatures = [
  { icon: 'users', title: 'Create client lines', text: 'Add a client in a few clicks, set the term and screens, then pass on the login.' },
  { icon: 'clock', title: 'Renew early', text: 'Extend running lines before they expire so your clients never lose a channel.' },
  { icon: 'doc', title: 'Every login type', text: 'Issue Xtream Codes, an M3U playlist or a MAG portal, whichever suits your client’s device.' },
  { icon: 'coins', title: 'Balance at a glance', text: 'See your remaining credits and the cost of a new line before you create it.' },
  { icon: 'gift', title: 'Test lines', text: 'Let prospects try the service briefly before paying, just as SWIPTV does for its own customers.' },
  { icon: 'chat', title: 'A team behind you', text: 'Reach the SWIPTV team on WhatsApp 24/7 for anything the panel does not answer.' },
];

const creditTable = [
  { months: 3, label: '3-month line' },
  { months: 6, label: '6-month line' },
  { months: 12, label: '12-month line' },
];

const startSteps = [
  { title: 'Request a demo', text: 'Watch the panel in action and ask your questions before spending anything.' },
  { title: 'Pick a credit pack', text: 'Choose a pack below and send the request on WhatsApp.' },
  { title: 'Receive your access', text: 'We confirm the payment and send your reseller login.' },
  { title: 'Open your first line', text: 'Create a client line, share the details and point your client to the free install guides.' },
];

export default function ResellerPage() {
  const crumbs = [{ name: 'Reseller program', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs), faqLd(resellerFaq))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Reseller program"
        title="Sell SWIPTV to your own customers"
        lead="A SWIPTV reseller receives a personal panel and a credit balance. You open and renew client lines and set your own prices. Your clients get the same 50,000+ channels, 4K streams and [install guides](/installation/) as our direct customers."
      >
        <div className="btn-row">
          <a href="#packs" className="btn btn--primary">View credit packs <Icon name="arrow" /></a>
          <WhatsAppButton message={whatsappMessages.resellerDemo} variant="outline">Ask for a panel demo</WhatsAppButton>
        </div>
      </PageHero>

      <section className="section" aria-labelledby="how-title">
        <div className="container">
          <SectionHead eyebrow="How it works" title="How credits turn into client lines" id="how-title">
            {resellerConfig.creditMeaning}. Credits leave your balance when you open or renew a line, so you know your cost before each sale.
          </SectionHead>
          <div className="grid grid--3">
            {creditTable.map((r) => (
              <div key={r.months} className="card">
                <h3>{r.label}</h3>
                <p>1 screen: <strong>{r.months} credits</strong></p>
                <p>2 screens: <strong>{r.months * 2} credits</strong></p>
                <p>3 screens: <strong>{r.months * 3} credits</strong></p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--alt" id="packs" aria-labelledby="packs-title">
        <div className="container">
          <SectionHead eyebrow="Credit packs" title="Pick your starting balance" id="packs-title">
            Larger packs make each credit cheaper. Every pack is confirmed and paid for inside the WhatsApp chat.
          </SectionHead>
          <PackPicker />
        </div>
      </section>

      <section className="section" id="calculator" aria-labelledby="calc-title">
        <div className="container">
          <SectionHead eyebrow="Profit calculator" title="Work out your margin" id="calc-title">
            Enter how many one-screen clients you expect and the monthly price you want to charge. The figures update as you type.
          </SectionHead>
          <ProfitCalculator />
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="panel-title">
        <div className="container">
          <SectionHead eyebrow="Your panel" title="What you can do in the reseller panel" id="panel-title" />
          <div className="grid grid--3">
            {panelFeatures.map((f, i) => (
              <Reveal key={f.title} delay={(i % 3) * 0.05}>
                <div className="card card--hover">
                  <div className="icon-badge"><Icon name={f.icon} /></div>
                  <h3>{f.title}</h3>
                  <p>{f.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="start-title">
        <div className="container">
          <SectionHead eyebrow="Getting started" title="Four steps from demo to first client" id="start-title" />
          <ol className="mini-steps mini-steps--row">
            {startSteps.map((s, i) => (
              <li key={s.title}>
                <span className="mini-steps__n" aria-hidden="true">{i + 1}</span>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="muted" style={{ marginTop: 28 }}>
            Your clients can use the public <Link href="/installation/">install guides</Link> and the <Link href="/support/">support centre</Link> for free. Buying just for your own home? The <Link href="/pricing/">regular plans</Link> fit better.
          </p>
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="rfaq-title">
        <div className="container" style={{ maxWidth: 880 }}>
          <SectionHead eyebrow="Reseller FAQ" title="Questions from resellers" id="rfaq-title" />
          <FaqAccordion items={resellerFaq} />
        </div>
      </section>

      <CtaBand
        title="Start reselling SWIPTV"
        text="Request a demo or buy your first credit pack on WhatsApp. We answer day and night."
        primary={{ href: '#packs', label: 'Pick a credit pack' }}
        whatsappMessage={whatsappMessages.reseller()}
        whatsappLabel="Chat with the reseller team"
      />
    </>
  );
}
