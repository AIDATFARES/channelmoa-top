import Link from 'next/link';
import Icon from '@/components/Icon';
import { ContactForm } from '@/components/Forms';
import WhatsAppButton from '@/components/WhatsAppButton';
import { JsonLd, PageHero } from '@/components/ui';
import { facts, site, whatsappMessages } from '@/config/site';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'ChannelMoa Contact | WhatsApp Support Open 24/7';
const description =
  'ChannelMoa contact page: message the team on WhatsApp 24/7 about the best IPTV subscription for you, a free trial, a channel check, device setup or reselling.';
const path = '/contact/';

export const metadata = buildMetadata({ title, description, path });

const expect = [
  { icon: 'clock', title: 'How fast we answer', text: `Someone is on the chat ${facts.supportHours || 'around the clock'}, weekends and public holidays included.` },
  { icon: 'search', title: 'Need it right now?', text: 'A lot of fixes are written down already in the support centre and the FAQ.', href: '/support/', cta: 'Open the help articles' },
  { icon: 'doc', title: 'What helps us help you', text: 'The model of your device, the app you use and a screenshot of any error. With those three details a single reply is usually enough.' },
];

export default function ContactPage() {
  const crumbs = [{ name: 'Contact', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description, type: 'ContactPage' }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Contact"
        title="Talk to the ChannelMoa team"
        lead="WhatsApp is the quickest route to ChannelMoa, whatever the hour. Ask about [plans](/pricing/), check a channel, ask for a [free trial](/free-trial/) or get help with [setup](/installation/)."
      />

      <section className="section">
        <div className="container contact-grid">
          <ContactForm />
          <div className="contact-side">
            <div className="card contact-card contact-card--wa">
              <div className="icon-badge"><Icon name="whatsapp" /></div>
              <h2>Start a WhatsApp chat</h2>
              <p>Skip the form and write to us directly.</p>
              <WhatsAppButton message={whatsappMessages.general} block>Open the chat</WhatsAppButton>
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
