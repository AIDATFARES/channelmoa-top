import Link from 'next/link';
import Icon from '@/components/Icon';
import FaqAccordion from '@/components/FaqAccordion';
import { TrialForm } from '@/components/Forms';
import { JsonLd, PageHero } from '@/components/ui';
import { trialFaq } from '@/data/faq';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, faqLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'ChannelMoa Free Trial: Test the IPTV Before You Pay';
const description =
  'ChannelMoa free trial lets you test 50,000+ channels, 200,000+ VOD titles and the 4K picture of the best IPTV subscription on your own TV first. No card needed.';
const path = '/free-trial/';

export const metadata = buildMetadata({ title, description, path });

const how = [
  { icon: 'doc', title: 'Answer a few quick questions', text: 'Your country, your device, the app you use and what you would like to test. It takes about a minute.' },
  { icon: 'whatsapp', title: 'Press send in WhatsApp', text: 'The button opens WhatsApp with every answer typed in, so all that is left is the send key.' },
  { icon: 'play', title: 'Test it, then decide', text: 'The team replies with trial access. Judge the picture on your TV and your internet line, then choose.' },
];

export default function FreeTrialPage() {
  const crumbs = [{ name: 'Free trial', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs), faqLd(trialFaq))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Free trial"
        title="Try ChannelMoa free before you pay"
        lead="The test that counts takes place in your own living room, on your TV and your broadband, with the channels you really watch. ChannelMoa gives a free trial on request, with no card and no strings. Pick a [plan](/pricing/) only if you like what you saw."
      />
      <section className="section">
        <div className="container trial-layout">
          <TrialForm />
          <aside className="trial-aside" aria-label="What happens during the free trial">
            <h2 className="heading-style trial-aside__title">What happens next</h2>
            <ol className="mini-steps">
              {how.map((h, i) => (
                <li key={h.title}>
                  <span className="mini-steps__n" aria-hidden="true">{i + 1}</span>
                  <div>
                    <h3>{h.title}</h3>
                    <p>{h.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="card card--quiet">
              <p><Icon name="info" width="18" height="18" style={{ display: 'inline', verticalAlign: '-3px' }} /> Get ready with the <Link href="/blog/test-iptv-free-trial/">free trial testing guide</Link> and the <Link href="/installation/">setup guide</Link> for your device.</p>
            </div>
          </aside>
        </div>
      </section>
      <section className="section section--alt" aria-labelledby="tfaq-title">
        <div className="container faq-split">
          <div className="section-head">
            <span className="eyebrow">Trial questions</span>
            <h2 id="tfaq-title">What people ask about the trial</h2>
            <p>Something else on your mind? <Link href="/contact/">Write to the team</Link> any time.</p>
          </div>
          <FaqAccordion items={trialFaq} />
        </div>
      </section>
    </>
  );
}
