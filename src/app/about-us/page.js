import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import { CardGrid } from '@/components/Sections';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { highlights } from '@/data/content';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'ChannelMoa About Us: The Team Behind the IPTV Service';
const description =
  'ChannelMoa explains how its IPTV service works: 50,000+ channels, 200,000+ VOD titles in 4K, clear prices and a WhatsApp team answering 24/7.';
const path = '/about-us/';

export const metadata = buildMetadata({ title, description, path, absoluteTitle: true });

const values = [
  { icon: 'doc', title: 'Nothing hidden', text: 'Prices, setup guides and [policies](/terms-of-service/) sit in the open, so you can read everything before you spend a cent.' },
  { icon: 'devices', title: 'Bring your own screen', text: 'The service runs on [hardware you already own](/devices/), from a Fire TV Stick to a MacBook.' },
  { icon: 'guide', title: 'A guide for every device', text: 'Each [setup guide](/installation/) deals with one device, so you only read the steps that apply to you.' },
  { icon: 'chat', title: 'A person replies', text: 'Your message lands with someone who looks at your actual setup. Start on the [contact page](/contact/).' },
];

export default function AboutPage() {
  const crumbs = [{ name: 'About us', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description, type: 'AboutPage' }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="About us"
        title="Who is behind ChannelMoa"
        lead="ChannelMoa is a [4K IPTV service](/features/) for people who want live TV, sport and films when it suits them, without a cable contract, a satellite dish or any technical background."
      />

      <section className="section">
        <div className="container split">
          <div className="split__media">
            <div className="media-frame">
              <Image src="/images/cm-hero-sofa.webp" alt="A viewer stretched out on a leather sofa with the remote, the relaxed evening ChannelMoa IPTV is meant for" width={2600} height={1733} sizes="(max-width: 900px) 100vw, 560px" />
            </div>
          </div>
          <div className="prose">
            <h2>What the service does</h2>
            <p>
              Live channels and an on-demand library travel to you over your home internet, in up to 4K. You put a player app on a <Link href="/devices/">device you already have</Link>, type in the login we send, and the line-up appears grouped by type and country.
            </p>
            <h2>How the name is written</h2>
            <p>
              The brand is spelled ChannelMoa, one word. Plenty of people type Channel Moa with a space, ChannelMOA in capitals or ChannelMoa IPTV when they search, and all of those lead here. Whatever you type, it is the same service with the same <Link href="/pricing/">plans</Link>.
            </p>
            <h2>Why we run it this way</h2>
            <p>
              A home rarely watches on one screen any more. The match is on in the lounge, someone follows a series on a tablet, the news plays on a phone. That is why plans cover <Link href="/pricing/">one, two or three screens</Link>, why there is a <Link href="/free-trial/">free trial</Link> before you pay and why support never assumes you know what an M3U link is.
            </p>
          </div>
        </div>
      </section>

      <section className="specs" aria-label="ChannelMoa in numbers">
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
          <SectionHead eyebrow="Our approach" title="Four habits we keep" />
          <CardGrid items={values} cols={4} />
        </div>
      </section>

      <section className="section">
        <div className="container prose">
          <h2>Serving the USA, Canada and Europe</h2>
          <p>
            Viewers in the USA, Canada and Europe are the core audience. The line-up carries national and local channels from those regions, plus bundles from the rest of the world. Looking for one channel in particular? Open the <Link href="/channels/">channels page</Link> or send us your list.
          </p>
          <h2>A panel for resellers</h2>
          <p>
            Independent sellers can offer ChannelMoa to their own clients through the <Link href="/reseller/">reseller program</Link>: a personal panel, credit bundles and a free hand on pricing.
          </p>
          <h2>Rights holders are heard</h2>
          <p>
            A public <Link href="/dmca/">copyright policy</Link> explains how to report content, and valid notices are acted on.
          </p>
          <div className="btn-row" style={{ marginTop: 32 }}>
            <Link href="/pricing/" className="btn btn--primary">Compare the plans <Icon name="arrow" /></Link>
            <Link href="/faq/" className="btn btn--secondary">Browse the FAQ</Link>
          </div>
        </div>
      </section>

      <CtaBand title="Prefer to ask a person first?" text="Write to the ChannelMoa team on WhatsApp before you buy. Many common answers are already in the [FAQ](/faq/)." whatsappMessage={whatsappMessages.general} />
    </>
  );
}
