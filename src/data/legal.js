import { site, facts } from '@/config/site';

/**
 * Legal pages: drafts that reflect how this website really works (no
 * customer accounts, no tracking cookies, no payments on the site; forms only
 * prepare a WhatsApp message). Bracketed placeholders mark details the
 * operator still has to supply. Have them reviewed, ideally by a lawyer;
 * while `legalReviewed` is false every page shows a "draft" notice.
 */
export const legalReviewed = false;
export const legalUpdated = '2026-12-14';

const domain = site.url.replace('https://', '');
const operator = site.legalName ? `${site.legalName} (“ChannelMoa”, “we”, “us”)` : 'ChannelMoa (“we”, “us”)';
const emailLine = site.contact.email ? ` or by email at ${site.contact.email}` : '';
const placeholder = (what) => `[${what}, to be supplied by the operator]`;

export const legalPages = {
  terms: {
    path: '/terms-of-service/',
    title: 'Terms of Service',
    seoTitle: 'ChannelMoa Terms of Service: Orders, Screens, Household Use',
    metaDescription: 'ChannelMoa terms of service for the best IPTV subscription: how orders are confirmed, how many screens a plan allows, household use, refunds and support rules.',
    description: 'The rules that apply when you browse this website or buy a ChannelMoa plan.',
    sections: [
      { h: '1. Who is covered', p: [`These terms apply to every visitor of ${domain} and to each subscription supplied by ${operator}. Placing an order means you accept them.`, `Operator: ${site.legalName || placeholder('Registered business name and address')}.`] },
      { h: '2. What you get', p: ['ChannelMoa gives you access to an internet television service. Once your order is confirmed, we send a login that you enter into a compatible player app made by a third party. We do not build, sell or control those apps.', 'The channel and VOD line-up changes over time. If one channel is important to you, ask [the team](/contact/) before paying, or request a [free trial](/free-trial/).'] },
      { h: '3. Ordering and paying', p: ['You order by writing to us on WhatsApp, either directly or through the [pricing page](/pricing/) and the [order form](/order/), which only prepare the message. This website does not take payments.', facts.paymentMethods.length ? `Accepted payment methods: ${facts.paymentMethods.join(', ')}.` : 'The team lists the payment options in the chat when you order.'] },
      { h: '4. Screens and household use', p: ['Every plan allows a set number of screens to play at the same time. The player can be installed on more devices, but only that number may stream together.', 'The login is for your own household. Passing it to people outside your home, reselling it or posting it online is not allowed, and such lines may be suspended. Reselling is possible only through the official [reseller program](/reseller/).'] },
      { h: '5. Acceptable use', p: ['You agree not to use the service for anything unlawful, not to disturb its operation, not to record or redistribute streams and not to get around its technical limits.'] },
      { h: '6. Refunds', p: ['Refund requests are handled under our [Refund Policy](/refund-policy/).'] },
      { h: '7. Availability', p: ['We work to keep the service running smoothly, yet the result also depends on your internet line, your device and third-party apps, which we do not control. We cannot guarantee an uninterrupted service.'] },
      { h: '8. Copyright', p: ['We respect the rights of content owners. The [DMCA & Copyright Policy](/dmca/) explains how to raise a concern.'] },
      { h: '9. Liability', p: ['To the extent the law permits, ChannelMoa is not liable for indirect or consequential loss arising from use of the service. Nothing here removes the legal rights you hold as a consumer.'] },
      { h: '10. Updates to the terms', p: ['These terms may be revised from time to time. The date at the top of this page marks the current version.'] },
      { h: '11. Governing law', p: [facts.jurisdiction ? `These terms are governed by the laws of ${facts.jurisdiction}.` : `Governing law: ${placeholder('Jurisdiction')}.`] },
      { h: '12. Contact', p: [`Questions about these terms can be sent to us on [WhatsApp](/contact/)${emailLine}.`] },
    ],
  },

  privacy: {
    path: '/privacy-policy/',
    title: 'Privacy Policy',
    seoTitle: 'ChannelMoa Privacy Policy: No Accounts, No Tracking Cookies',
    metaDescription: 'ChannelMoa privacy policy: no user accounts or tracking cookies, forms that only open WhatsApp, the small amount of subscription data kept and your data rights.',
    description: 'What this website and the ChannelMoa team collect, why they collect it and what you can do about it.',
    sections: [
      { h: '1. Who is responsible', p: [`This policy describes how ${operator} handles personal data when you visit ${domain} or get in touch. Operator: ${site.legalName || placeholder('Registered business name and address')}.`] },
      { h: '2. What the website collects', p: ['The website has no customer accounts and does not store what you type into forms. The [free trial](/free-trial/), [contact](/contact/) and [order](/order/) forms run inside your browser and open WhatsApp with a prepared message. Nothing leaves your device until you press send in WhatsApp.', 'Our hosting provider may process routine technical data such as the IP address, browser type and requested pages in order to serve the site securely.'] },
      { h: '3. Cookies and storage', p: ['We use no advertising or analytics cookies. The site stores a single session flag in your browser so the WhatsApp tip stays closed once you dismiss it. Should that change, this policy will be updated and consent requested where the law requires it.'] },
      { h: '4. WhatsApp conversations', p: ['When you write to us on WhatsApp we can see your number, profile name and messages, and we use them to reply, process your order and give support. WhatsApp is run by WhatsApp LLC / Meta, whose own privacy policy covers how it processes messages.'] },
      { h: '5. Subscription records', p: ['To run your subscription we keep only what is necessary: your contact number, your plan with its start and end dates and, for MAG boxes, the MAC address of the device.'] },
      { h: '6. Retention', p: ['Subscription and support records are kept for as long as they are needed to run the service and meet legal duties, then deleted.'] },
      { h: '7. Sharing', p: ['We do not sell personal data. It is shared only with providers needed to operate the service, or when the law demands it.'] },
      { h: '8. Your rights', p: [`To view, correct or delete your data, contact us on [WhatsApp](/contact/)${emailLine}. Depending on where you live, local law may give you further rights.`] },
      { h: '9. Changes', p: ['This policy may be updated. The date at the top marks the current version.'] },
    ],
  },

  refund: {
    path: '/refund-policy/',
    title: 'Refund Policy',
    seoTitle: 'ChannelMoa Refund Policy: 5 Days for Technical Faults',
    metaDescription: 'ChannelMoa refund policy: report a technical fault within 5 days of purchase and, if support cannot fix it, you may ask for a refund. Steps explained.',
    description: 'When a ChannelMoa subscription can be refunded and how to ask for it.',
    sections: [
      { h: '1. Check before buying', p: ['Read the [setup guide](/installation/) for your device and ask the team about compatibility or particular channels before paying. A [free trial](/free-trial/) is available on request and removes most surprises.'] },
      { h: `2. ${facts.refundWindowDays ? `The ${facts.refundWindowDays}-day window` : 'Resolution period'}`, p: [facts.refundWindowDays ? `If a technical fault stops you using the service after activation, tell the team within ${facts.refundWindowDays} days of purchase. Should we be unable to fix it within that time, you may ask for a refund.` : 'The team confirms the refund period in writing when you order.', 'To request a refund, write to us on [WhatsApp](/contact/) with your order details and a short description of the fault.'] },
      { h: '3. When a refund does not apply', p: ['Refunds cover faults on our side that support cannot solve. They normally do not apply when the cause is an internet line below the recommended speed, a device that cannot run a suitable player, or a change of mind after the service worked as described.'] },
      { h: '4. Give us the chance to fix it', p: ['Most problems, for example [login errors](/support/troubleshooting/#login-error), choosing a player or [buffering](/blog/what-4k-iptv-needs/), are solved quickly. Please let the team help before a refund is processed.'] },
      { h: '5. How refunds are paid', p: ['Approved refunds go back through the original payment method where possible, and the time they take depends on that method.'] },
      { h: '6. Your statutory rights', p: ['Nothing in this policy limits the rights you have under consumer protection law.'] },
    ],
  },

  dmca: {
    path: '/dmca/',
    title: 'DMCA & Copyright Policy',
    seoTitle: 'ChannelMoa DMCA & Copyright Policy: Notices Explained',
    metaDescription: 'ChannelMoa DMCA and copyright policy: how rights holders send a notice, what it must contain, how counter-notices work and how repeat infringement is handled.',
    description: 'How rights holders can raise a copyright concern with ChannelMoa, and how counter-notices are handled.',
    sections: [
      { h: '1. Our position', p: ['ChannelMoa respects the rights of content owners and expects its customers to do the same. Each copyright notice is reviewed and valid ones are acted on, which may mean removing or disabling access to the material concerned.'] },
      { h: '2. Sending a notice', p: [`Send notices to us on [WhatsApp](/contact/)${emailLine}. Designated agent and postal address: ${placeholder('Copyright agent name and address')}. A notice should include:`], list: ['The physical or electronic signature of the rights holder or of a person authorised to act for them', 'A description of the copyrighted work you believe has been infringed', 'The material or channel concerned, described precisely enough for us to locate it', 'Your full name, postal address, phone number and email address', 'A statement that you believe in good faith that the use is not authorised by the rights holder, its agent or the law', 'A statement, under penalty of perjury, that the notice is accurate and that you are allowed to act for the rights holder'] },
      { h: '3. Counter-notices', p: ['If you believe material was removed by mistake, you may send a counter-notice containing your contact details, a description of the material, a statement under penalty of perjury that it was removed in error and your consent to the jurisdiction of the relevant court.'] },
      { h: '4. Repeat infringement', p: ['Subscriptions of users who infringe copyright more than once may be suspended or ended.'] },
      { h: '5. Trademarks', p: ['Names of devices, apps and channels on this website belong to their owners and appear only to describe [compatibility](/devices/). Naming them does not imply endorsement.'] },
    ],
  },
};
