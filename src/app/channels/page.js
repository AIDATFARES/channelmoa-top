import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import Reveal from '@/components/Reveal';
import ScreenGallery from '@/components/ScreenGallery';
import WhatsAppButton from '@/components/WhatsAppButton';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { categories, categoryTabs } from '@/data/content';
import { serviceStats } from '@/lib/stats';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'ChannelMoa Channel List: 50,000+ Live TV Channels in 4K';
const description =
  'ChannelMoa runs the best IPTV subscription line-up for sport, news, kids and world TV: 50,000+ channels and 200,000+ VOD movies and series in 4K and Full HD.';
const path = '/channels/';

export const metadata = buildMetadata({ title, description, path });

export default function ChannelsPage() {
  const crumbs = [{ name: 'Channels', path }];
  const groups = categoryTabs.filter((t) => t.id !== 'all').map((t) => ({ ...t, items: categories.filter((c) => c.tab === t.id) }));
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description, type: 'CollectionPage' }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="The line-up"
        title="What fills 50,000+ live channels and 200,000+ VOD titles"
        lead="ChannelMoa sorts its channels by type and country, so live sport, news, children’s TV and world packages stay a few taps away. Every [plan](/pricing/) unlocks the full list, in 4K or Full HD, with the TV guide."
      />

      <section className="section section--tight" aria-labelledby="gallery-title">
        <div className="container">
          <SectionHead eyebrow="Inside the player" title="The channel list as an app displays it" id="gallery-title">
            Every capture was taken in a player app that is logged in to the service: live games next to the guide, network and local stations, films and the on-demand library. Click a screenshot to see it full size.
          </SectionHead>
          <ul className="stat-tiles">
            {serviceStats().map((s) => (
              <li key={s.label}><strong>{s.value}</strong> <span>{s.label}</span></li>
            ))}
          </ul>
          <ScreenGallery />
          <div className="gallery-cta">
            <div>
              <p className="gallery-cta__title">See this on your own TV</p>
              <p>Pick a <Link href="/pricing/">plan</Link>, or confirm your <Link href="/devices/">device</Link> works first.</p>
            </div>
            <div className="btn-row">
              <Link href="/pricing/" className="btn btn--primary">Compare plans <Icon name="arrow" /></Link>
              <WhatsAppButton message={whatsappMessages.channels} variant="outline">Ask about a channel</WhatsAppButton>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="groups-title">
        <div className="container">
          <SectionHead eyebrow="How it is organised" title="Five areas behind one ChannelMoa login" id="groups-title">
            Channels come and go, so a fixed list would be out of date within weeks. This is how the line-up is arranged instead. Want one specific channel? [Ask the team](/contact/) or look for it during a [free trial](/free-trial/).
          </SectionHead>
          <div className="channel-groups">
            {groups.map((g) => (
              <Reveal key={g.id} className="channel-group">
                <h3 className="channel-group__title">{g.label}</h3>
                <ul>
                  {g.items.map((c) => (
                    <li key={c.id} className={`bento__card bento__card--${c.tone} bento__card--static`}>
                      <div className="bento__head">
                        <span className="bento__icon"><Icon name={c.icon} /></span>
                        <h4 className="bento__title">{c.title}</h4>
                      </div>
                      <p>{c.text}</p>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="quality-title">
        <div className="container split">
          <Reveal className="split__media">
            <div className="media-frame">
              <Image src="/images/player/cm-news-live.webp" alt="ChannelMoa channel list in a player app, with a news channel playing beside the list of stations" width={1920} height={1027} sizes="(max-width: 900px) 100vw, 560px" unoptimized />
            </div>
          </Reveal>
          <div>
            <SectionHead eyebrow="Picture and guide" title="What shows up on your screen" id="quality-title" />
            <ul className="check-list check-list--big">
              <li><Icon name="check" /> <span><strong>4K and Full HD.</strong> A large share of channels and titles stream in 4K, the rest in Full HD. Your connection and TV set the limit, as the <Link href="/blog/what-4k-iptv-needs/">4K requirements article</Link> explains.</span></li>
              <li><Icon name="check" /> <span><strong>A guide with content.</strong> Apps that support EPG show what is on now and next for each channel. See <Link href="/support/getting-started/#epg-guide">how the EPG works</Link>.</span></li>
              <li><Icon name="check" /> <span><strong>99.9% server uptime.</strong> Capacity is planned for busy evenings and big fixtures. When a single channel acts up, the <Link href="/support/troubleshooting/">troubleshooting page</Link> lists what to try.</span></li>
            </ul>
          </div>
        </div>
      </section>

      <CtaBand
        title="Test your must-have channel before paying"
        text="Message the team with your list, or look for the channel yourself during a [free trial](/free-trial/)."
        primary={{ href: '/pricing/', label: 'View ChannelMoa plans' }}
        whatsappMessage={whatsappMessages.channels}
        whatsappLabel="Ask about a channel"
      />
    </>
  );
}
