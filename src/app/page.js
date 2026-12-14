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
const title = 'ChannelMoa IPTV | Best IPTV Subscription 2027 in 4K';
const description =
  'ChannelMoa IPTV puts 50,000+ channels and 200,000+ VOD movies & series on your screen in 4K: the best IPTV subscription for sport and films, with a free trial.';

export const metadata = buildMetadata({ title, description, path: '/' });

export default function HomePage() {
  const packs = resellerConfig.packages;

  return (
    <>
      <JsonLd data={graph(webPageLd({ path: '/', name: title, description }), serviceLd(), faqLd(homeFaq))} />

      {/* Hero: full-width lifestyle photo, dark fade from the left, copy on the left */}
      <section className="cm-hero" aria-labelledby="hero-title">
        <Image
          src="/images/cm-hero-sofa.webp"
          alt="A viewer stretched out on a brown leather sofa with the remote in hand, ready to watch live TV with a ChannelMoa IPTV subscription"
          fill
          sizes="100vw"
          priority
          unoptimized
          className="cm-hero__img"
        />
        <div className="cm-hero__shade" aria-hidden="true" />
        <div className="container cm-hero__inner">
          <p className="mi-hero__pill">
            <b>4K</b> {homeFrom ? `IPTV plans from ${homeFrom}` : 'The ChannelMoa IPTV service'}
          </p>
          <h1 id="hero-title">
            ChannelMoa IPTV: live sport, films and series on every screen at home
          </h1>
          <p className="lead">
            ChannelMoa brings <Link href="/channels/">50,000+ live channels</Link> and a 200,000+ title VOD library to the <Link href="/devices/">TV, stick or phone you already have</Link>, in up to 4K, on servers with 99.9% uptime. Every device has its own <Link href="/installation/">setup guide</Link>, and a free trial lets you test it all first.
          </p>
          <div className="btn-row">
            <Link href="/pricing/" className="btn btn--primary btn--lg">
              View the plans <Icon name="arrow" />
            </Link>
            {facts.freeTrial && (
              <WhatsAppButton message={whatsappMessages.freeTrial} size="lg" variant="outline">
                Try it free first
              </WhatsAppButton>
            )}
          </div>
        </div>
      </section>

      {/* Facts strip (the only section between hero and plans) */}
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

      {/* Plans: three separate cards */}
      <section className="section" id="plans" aria-labelledby="plans-title">
        <div className="container">
          <SectionHead eyebrow="IPTV plans and prices" title="Pick your ChannelMoa IPTV subscription" id="plans-title">
            Each plan opens the full [channel line-up](/channels/), the VOD library, 4K and Full HD, the EPG guide and [WhatsApp support](/support/). Choose 3, 6 or 12 months: the longer the plan, the less you pay per month.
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

      {/* Movies and series posters (auto-scrolling strip) */}
      <section className="section section--alt" aria-labelledby="vod-title">
        <div className="container">
          <SectionHead eyebrow="Movies and series on demand" title="A film night is always one click away" id="vod-title">
            The VOD library holds 200,000+ movies and series, from new releases to whole box sets. Here is a small sample of the posters you scroll through in the player.
          </SectionHead>
        </div>
        <PosterStrip />
      </section>

      {/* Player screenshot showcase */}
      <section className="section" aria-labelledby="gallery-title">
        <div className="container">
          <SectionHead eyebrow="Real player screenshots" title="What ChannelMoa looks like inside a player app" id="gallery-title">
            Genuine captures from a player app: live sport next to its channel list, network and local stations, news and a film library in 4K. All of it comes with one [ChannelMoa plan](/pricing/), and the [channels page](/channels/) shows how it is sorted.
          </SectionHead>
          <ScreenGallery />
          <div className="gallery-cta">
            <div>
              <p className="gallery-cta__title">Curious whether your channels are in?</p>
              <p>Check the <Link href="/pricing/">plans</Link>, confirm your <Link href="/devices/">device</Link> or ask about one channel.</p>
            </div>
            <div className="btn-row">
              <Link href="/pricing/" className="btn btn--primary">Compare plans <Icon name="arrow" /></Link>
              <WhatsAppButton message={whatsappMessages.channels} variant="outline">Check a channel</WhatsAppButton>
            </div>
          </div>
        </div>
      </section>

      {/* Content sections */}
      <section className="section section--alt" aria-labelledby="cats-title">
        <div className="container">
          <SectionHead eyebrow="What is on" title="Live TV and VOD, sorted so nothing is hard to find" id="cats-title">
            Sport, films, news, family and world TV each have a corner of their own, so tonight’s match or the next episode is only a couple of clicks away.
          </SectionHead>
          <CategoryExplorer />
        </div>
      </section>

      {/* How it works */}
      <section className="section" aria-labelledby="how-title">
        <div className="container">
          <SectionHead eyebrow="How it works" title="Three steps from order to first channel" id="how-title">
            No technician, no satellite dish and no box to rent. A [compatible device](/devices/) and a home internet line are enough.
          </SectionHead>
          <Steps />
        </div>
      </section>

      {/* Devices */}
      <section className="section section--alt" aria-labelledby="devices-title">
        <div className="container">
          <SectionHead eyebrow="Devices" title="It plays on the screens already in your home" id="devices-title">
            ChannelMoa runs on [Fire TV Stick](/installation/firestick/), [Samsung](/installation/samsung-tv/) and [LG](/installation/lg-tv/) Smart TVs, [Android TV](/installation/android-tv/), Apple TV, MAG boxes, phones, tablets and computers. Every one has its own step-by-step guide.
          </SectionHead>
          <DeviceGrid limit={6} />
          <div className="btn-row" style={{ marginTop: 32 }}>
            <Link href="/devices/" className="btn btn--secondary">See every device <Icon name="arrow" /></Link>
            <Link href="/installation/" className="btn btn--ghost">Setup guides</Link>
          </div>
        </div>
      </section>

      {/* Reseller teaser */}
      <section className="section" aria-labelledby="resell-title">
        <div className="container">
          <div className="resell-teaser">
            <div>
              <span className="eyebrow">For resellers</span>
              <h2 id="resell-title">Turn ChannelMoa into your own IPTV business</h2>
              <p className="lead">
                Buy credits in bulk, open client lines in your own panel and set your own prices. One credit covers one month of one connection, and bundles start at {packs[0].credits} credits for {formatMoney(packs[0].price)}.
              </p>
              <div className="btn-row">
                <Link href="/reseller/" className="btn btn--primary">Look at the reseller program <Icon name="arrow" /></Link>
                <WhatsAppButton message={whatsappMessages.resellerDemo} variant="outline">Ask for a panel demo</WhatsAppButton>
              </div>
            </div>
            <ul className="resell-teaser__list">
              <li><Icon name="panel" /> <span><strong>A personal panel</strong> to create, renew and follow client lines</span></li>
              <li><Icon name="coins" /> <span><strong>Credit bundles</strong> from {packs[0].credits} to {packs[packs.length - 1].credits} credits</span></li>
              <li><Icon name="calc" /> <span><strong>A margin calculator</strong> on the <Link href="/reseller/">reseller page</Link></span></li>
              <li><Icon name="chat" /> <span><strong>A WhatsApp line</strong> straight to the ChannelMoa team</span></li>
            </ul>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section section--alt" aria-labelledby="faq-title">
        <div className="container faq-split">
          <div className="faq-split__aside">
            <SectionHead eyebrow="FAQ" title="What people ask before subscribing" id="faq-title">
              Quick answers to the common questions. The [full FAQ](/faq/) and the [support centre](/support/) go further.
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
      <section className="section" aria-labelledby="blog-title">
        <div className="container">
          <SectionHead eyebrow="From the blog" title="Two long reads before you spend a cent" id="blog-title">
            In-depth articles by the ChannelMoa team. All of them are on the [blog](/blog/).
          </SectionHead>
          <div className="post-grid post-grid--two">
            {posts.slice(0, 2).map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Tonight’s match could be on your screen"
        text="Pick a plan now, or [ask for a free trial](/free-trial/) and judge the picture on your own TV first."
        primary={{ href: '/pricing/', label: 'See ChannelMoa plans' }}
        whatsappMessage={whatsappMessages.freeTrial}
        whatsappLabel="Ask for a free trial"
      />
    </>
  );
}
