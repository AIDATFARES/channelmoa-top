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

const title = 'ChannelMoa Reseller Panel: IPTV Credits from $399';
const description =
  'ChannelMoa reseller program: credit bundles from $399, a personal panel and your own prices. Resell the best IPTV subscription with 50,000+ channels in 4K.';
const path = '/reseller/';

export const metadata = buildMetadata({ title, description, path });

const panelFeatures = [
  { icon: 'users', title: 'Create client lines', text: 'Add a client in a few clicks, pick the length and the screens, then pass on the login.' },
  { icon: 'clock', title: 'Renew early', text: 'Extend a running line before it expires so your client never loses a channel.' },
  { icon: 'doc', title: 'Every login type', text: 'Hand out Xtream Codes, an M3U playlist or a MAG portal, whichever suits the client’s device.' },
  { icon: 'coins', title: 'Balance at a glance', text: 'Check the credits left and the cost of a new line before you create it.' },
  { icon: 'gift', title: 'Test lines', text: 'Let prospects try the service for a short time before they pay, just as ChannelMoa does for its own customers.' },
  { icon: 'chat', title: 'A team behind you', text: 'Message the ChannelMoa team on WhatsApp 24/7 about anything the panel does not answer.' },
];

const creditTable = [
  { months: 3, label: '3 months' },
  { months: 6, label: '6 months' },
  { months: 12, label: '12 months' },
];

const startSteps = [
  { title: 'Ask for a demo', text: 'Watch the panel in action and ask questions before you spend anything.' },
  { title: 'Choose a bundle', text: 'Select a credit bundle below and send the request on WhatsApp.' },
  { title: 'Receive your access', text: 'Payment is confirmed in the chat and your reseller login follows.' },
  { title: 'Create the first line', text: 'Set up a client line, share the details and send the client to the free setup guides.' },
];

export default function ResellerPage() {
  const crumbs = [{ name: 'Reseller program', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs), faqLd(resellerFaq))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Reseller program"
        title="Sell ChannelMoa to your own clients"
        lead="A ChannelMoa reseller receives a personal panel and a credit balance. You create and renew client lines and decide your own prices. Your clients get the same 50,000+ channels, 4K streams and [setup guides](/installation/) as direct customers."
      >
        <div className="btn-row">
          <a href="#packs" className="btn btn--primary">View credit bundles <Icon name="arrow" /></a>
          <WhatsAppButton message={whatsappMessages.resellerDemo} variant="outline">Ask for a panel demo</WhatsAppButton>
        </div>
      </PageHero>

      <section className="section" aria-labelledby="how-title">
        <div className="container">
          <SectionHead eyebrow="How it works" title="How credits turn into client lines" id="how-title">
            {resellerConfig.creditMeaning}. A line costs credits when you create or renew it, so your cost is clear before each sale.
          </SectionHead>
          <div className="grid grid--3">
            {creditTable.map((r) => (
              <div key={r.months} className="card">
                <h3>{r.label} line</h3>
                <ul className="check-list">
                  {[1, 2, 3].map((n) => <li key={n}><Icon name="check" /> <span>{n} screen{n > 1 ? 's' : ''}: <strong>{r.months * n} credits</strong></span></li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--alt" id="packs" aria-labelledby="packs-title">
        <div className="container">
          <SectionHead eyebrow="Credit bundles" title="Pick your starting balance" id="packs-title">
            Larger bundles lower the price of each credit. Each bundle is confirmed and paid inside the WhatsApp chat.
          </SectionHead>
          <PackPicker />
        </div>
      </section>

      <section className="section" id="calculator" aria-labelledby="calc-title">
        <div className="container">
          <SectionHead eyebrow="Margin calculator" title="Work out what you could earn" id="calc-title">
            Type the number of one-screen clients you expect and the monthly price you plan to charge. The result updates as you type.
          </SectionHead>
          <ProfitCalculator />
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="panel-title">
        <div className="container">
          <SectionHead eyebrow="Your panel" title="What you can do in the panel" id="panel-title" />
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
          <SectionHead eyebrow="First steps" title="Four steps from demo to your first client" id="start-title" />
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
            Your clients can use the public <Link href="/installation/">setup guides</Link> and the <Link href="/support/">support centre</Link> for free. Buying just for your own home? The <Link href="/pricing/">regular plans</Link> fit better.
          </p>
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="rfaq-title">
        <div className="container" style={{ maxWidth: 880 }}>
          <SectionHead eyebrow="Reseller FAQ" title="Questions from other resellers" id="rfaq-title" />
          <FaqAccordion items={resellerFaq} />
        </div>
      </section>

      <CtaBand
        title="Start reselling ChannelMoa"
        text="Request a demo or your first credit bundle on WhatsApp. Replies come day and night."
        primary={{ href: '#packs', label: 'Choose a bundle' }}
        whatsappMessage={whatsappMessages.reseller()}
        whatsappLabel="Message the reseller team"
      />
    </>
  );
}
