import Link from 'next/link';
import Icon from '@/components/Icon';
import { ContactForm } from '@/components/Forms';
import WhatsAppButton from '@/components/WhatsAppButton';
import { JsonLd, PageHero } from '@/components/ui';
import { facts, site, whatsappMessages } from '@/config/site';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'SWIPTV Contact | Chat with Support on WhatsApp 24/7';
const description =
  'SWIPTV contact: write to the team on WhatsApp 24/7 about a free trial, a channel check, device setup, the best IPTV subscription plan or the reseller panel.';
const path = '/contact/';

export const metadata = buildMetadata({ title, description, path });

const expect = [
  { icon: 'clock', title: 'Reply times', text: `The team is online ${facts.supportHours || 'around the clock'}, weekends and holidays included.` },
  { icon: 'search', title: 'Need an answer right now?', text: 'Many fixes are already written down in the support centre and the FAQ.', href: '/support/', cta: 'Open the help articles' },
  { icon: 'doc', title: 'What to include', text: 'Your device model, the player app you use and a photo of any error message. With those three details, one reply usually solves it.' },
];

export default function ContactPage() {
  const crumbs = [{ name: 'Contact', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description, type: 'ContactPage' }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Contact"
        title="Contact the SWIPTV team"
        lead="WhatsApp is the quickest way to reach SWIPTV, whatever the hour. Ask about [plans](/pricing/), check a channel, request a [free trial](/free-trial/) or get help [installing](/installation/)."
      />

      <section className="section">
        <div className="container contact-grid">
          <ContactForm />
          <div className="contact-side">
            <div className="card contact-card contact-card--wa">
              <div className="icon-badge"><Icon name="whatsapp" /></div>
              <h2>Message us on WhatsApp</h2>
              <p>Skip the form and start a chat right away.</p>
              <WhatsAppButton message={whatsappMessages.general} block>Chat on WhatsApp</WhatsAppButton>
            </div>
            {site.contact.email && (
              <div className="card contact-card">
                <div className="icon-badge"><Icon name="mail" /></div>
                <h2>Email</h2>
                <p><a href={`mailto:${site.contact.email}`}>{site.contact.email}</a></p>
              </div>
            )}
            {expect.map((e) => (
              <div key={e.title} className="card card--quiet contact-tip">
                <Icon name={e.icon} />
                <div>
                  <h3>{e.title}</h3>
                  <p>{e.text}</p>
                  {e.href && <Link href={e.href} className="text-link">{e.cta} <Icon name="arrow" /></Link>}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
