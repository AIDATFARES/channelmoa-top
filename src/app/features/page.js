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

const title = 'ChannelMoa Features: 4K, EPG and Up to 3 Screens';
const description =
  'ChannelMoa features of the best IPTV subscription: 50,000+ channels, 200,000+ VOD, 4K and Full HD, EPG, Xtream, M3U and MAG logins and WhatsApp support 24/7.';
const path = '/features/';

export const metadata = buildMetadata({ title, description, path });

const deep = [
  {
    eyebrow: 'Live TV',
    title: 'Live channels with a guide that makes sense',
    text: 'Each channel shows its logo and the programme on air, filed under its type and country. Hop between sport, news and entertainment with the remote, and keep favourites at the top of the list.',
    points: ['50,000+ live channels to browse', 'Now and next shown in the EPG', 'Favourites and recent channels in most apps'],
    image: '/images/player/cm-network.webp',
    alt: 'ChannelMoa channel list in a player app, local network stations listed by city with a scenic clip playing',
    w: 1920,
    h: 1025,
  },
  {
    eyebrow: 'On demand',
    title: '200,000+ VOD titles for when you skip live TV',
    text: 'Films and series sit in their own sections, shown as posters. Episodes follow season order, and most players pick up at the minute you paused.',
    points: ['Single films and whole series', 'Poster tiles with year and rating', 'Resume playback in most apps'],
    image: '/images/player/cm-posters.webp',
    alt: 'ChannelMoa VOD category in a player app with rows of movie posters',
    w: 1920,
    h: 1023,
  },
  {
    eyebrow: 'Live sport',
    title: 'A match somewhere, every evening',
    text: 'Football, American football, baseball, basketball and motorsport each get their own groups, and many games have a dedicated channel, which makes the one you want quick to spot.',
    points: ['Sports networks plus single-game channels', 'Kick-off times listed in the guide', 'Up to 3 screens, so two people can follow different games'],
    image: '/images/player/cm-gridiron.webp',
    alt: 'ChannelMoa sports channel list with an American football game playing in the player',
    w: 1920,
    h: 1029,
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
        title="What a ChannelMoa plan includes"
        lead="A single subscription brings live TV, an on-demand library, a TV guide and several login types. Below is what each of them means in daily use, so you know what you get before comparing [plans](/pricing/)."
      />
      <section className="section" aria-labelledby="all-features-title">
        <div className="container">
          <SectionHead eyebrow="Overview" title="Eight things every ChannelMoa plan has" id="all-features-title">
            Each one is part of every [plan](/pricing/), whatever the length or the screen count.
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
          <SectionHead eyebrow="Login types" title="Three ways to log in" id="login-title">
            You receive the login that fits your device. The [login types article](/support/getting-started/#login-types) compares all three.
          </SectionHead>
          <div className="grid grid--3">
            <div className="card card--hover"><div className="icon-badge"><Icon name="lock" /></div><h3>Xtream Codes</h3><p>A server address, a username and a password. It loads channel groups, EPG and VOD in one go, which is why most current apps favour it.</p></div>
            <div className="card card--hover"><div className="icon-badge"><Icon name="doc" /></div><h3>M3U playlist</h3><p>A single web link that nearly every player accepts, even <Link href="/installation/windows/">VLC on a computer</Link>.</p></div>
            <div className="card card--hover"><div className="icon-badge"><Icon name="box" /></div><h3>MAG portal</h3><p>Made for MAG set-top boxes and tied to the box’s MAC address. The <Link href="/installation/mag/">MAG guide</Link> shows where it goes.</p></div>
          </div>
        </div>
      </section>

      <CtaBand
        title="Try all of it on your own TV"
        text="Ask for a [free trial](/free-trial/) first, or jump straight to the plans."
        primary={{ href: '/pricing/', label: 'Pick a plan' }}
        whatsappMessage={whatsappMessages.freeTrial}
        whatsappLabel="Get a free trial"
      />
    </>
  );
}
