import { site, facts } from '@/config/site';

/**
 * Legal pages: drafts that reflect how this website really works (no
 * customer accounts, no tracking cookies, no payments on the site; forms only
 * prepare a WhatsApp message). Bracketed placeholders mark details the
 * operator still has to supply. Have them reviewed, ideally by a lawyer;
 * while `legalReviewed` is false every page shows a "draft" notice.
 */
export const legalReviewed = false;
export const legalUpdated = '2026-12-07';

const domain = site.url.replace('https://', '');
const operator = site.legalName ? `${site.legalName} (“SWIPTV”, “we”, “us”)` : 'SWIPTV (“we”, “us”)';
const emailLine = site.contact.email ? ` or by email at ${site.contact.email}` : '';
const placeholder = (what) => `[${what}, to be provided by the operator]`;

export const legalPages = {
  terms: {
    path: '/terms-of-service/',
    title: 'Terms of Service',
    seoTitle: 'SWIPTV | Terms of Service: Orders, Screens & Household Use',
    metaDescription: 'SWIPTV terms of service for the best IPTV subscription: how an order is confirmed, the screens each plan allows, household use, refunds and support.',
    description: 'The rules that apply when you use this website or take out a SWIPTV plan.',
    sections: [
      { h: '1. Scope', p: [`These terms cover everyone who uses ${domain} and every subscription provided by ${operator}. Placing an order means you accept them.`, `Operator: ${site.legalName || placeholder('Registered business name and address')}.`] },
      { h: '2. What you are buying', p: ['SWIPTV gives you access to an internet television service. After we confirm your order we send a login, which you enter into a compatible player app made by a third party. We neither make nor control those apps.', 'The channel and VOD line-up changes over time. If a particular channel matters to you, ask [the team](/contact/) before paying, or request a [free trial](/free-trial/).'] },
      { h: '3. Ordering and payment', p: ['You order by writing to us on WhatsApp, either directly or through the [pricing page](/pricing/) and the [order form](/order/), which merely prepare that message. This website does not take payments.', facts.paymentMethods.length ? `Accepted payment methods: ${facts.paymentMethods.join(', ')}.` : 'The team lists the available payment options in the chat when you order.'] },
      { h: '4. Screens and household use', p: ['Every plan lets a fixed number of screens play at once. You can install the player on more devices, but no more than that number may stream together.', 'Your login is for your own household. Sharing it outside your home, reselling it or publishing it online is not allowed, and such lines may be suspended. Resale is possible only through the official [reseller program](/reseller/).'] },
      { h: '5. Acceptable use', p: ['You must not use the service for anything unlawful, interfere with it, record or redistribute its streams, or get around its technical limits.'] },
      { h: '6. Refunds', p: ['Refund requests are handled under our [Refund Policy](/refund-policy/).'] },
      { h: '7. Availability', p: ['We work to keep the service running well, but the result also depends on your internet line, your device and third-party apps, which we do not control. We cannot guarantee uninterrupted service.'] },
      { h: '8. Copyright', p: ['We respect content owners. Our [DMCA & Copyright Policy](/dmca/) explains how to raise a concern.'] },
      { h: '9. Liability', p: ['To the extent the law allows, SWIPTV is not liable for indirect or consequential loss arising from use of the service. Nothing in these terms removes your legal rights as a consumer.'] },
      { h: '10. Changes to these terms', p: ['We may revise these terms from time to time. The date at the top of the page shows which version applies.'] },
      { h: '11. Governing law', p: [facts.jurisdiction ? `These terms are governed by the laws of ${facts.jurisdiction}.` : `Governing law: ${placeholder('Jurisdiction')}.`] },
      { h: '12. Contact', p: [`Send questions about these terms to us on [WhatsApp](/contact/)${emailLine}.`] },
    ],
  },

  privacy: {
    path: '/privacy-policy/',
    title: 'Privacy Policy',
    seoTitle: 'SWIPTV | Privacy Policy: No Accounts, No Tracking Cookies',
    metaDescription: 'SWIPTV privacy policy: no customer accounts, no tracking cookies, forms that only open WhatsApp, the minimal subscription data we keep and your rights.',
    description: 'What this website and the SWIPTV team collect, the reason, and what you can do about it.',
    sections: [
      { h: '1. Who is responsible', p: [`This policy describes how ${operator} handles personal data when you visit ${domain} or get in touch. Operator: ${site.legalName || placeholder('Registered business name and address')}.`] },
      { h: '2. Data this website collects', p: ['The website has no customer accounts and does not keep what you type into forms. The [free trial](/free-trial/), [contact](/contact/) and [order](/order/) forms work in your browser and open WhatsApp with a prepared message. Nothing leaves your device until you press send in WhatsApp.', 'Our hosting provider may process routine technical data, such as IP address, browser type and requested pages, to deliver the site securely.'] },
      { h: '3. Cookies and local storage', p: ['We use no advertising or analytics cookies. The site stores a single session flag in your browser so that the WhatsApp tip stays closed once you dismiss it. If this changes we will update the policy and ask for consent where the law requires it.'] },
      { h: '4. WhatsApp chats', p: ['When you write to us on WhatsApp we can see your number, profile name and messages. We use them to answer you, process your order and give support. WhatsApp is run by WhatsApp LLC / Meta, and its own privacy policy governs how it handles messages.'] },
      { h: '5. Subscription records', p: ['To run your subscription we keep only what is necessary: your contact number, your plan with its start and end dates and, for MAG boxes, the device MAC address.'] },
      { h: '6. Retention', p: ['Subscription and support records are kept for as long as they are needed to provide the service and meet legal duties, then deleted.'] },
      { h: '7. Sharing', p: ['We do not sell personal data. We share it only with providers needed to operate the service, or where the law demands it.'] },
      { h: '8. Your rights', p: [`To view, correct or delete your data, write to us on [WhatsApp](/contact/)${emailLine}. Depending on where you live, local law may give you further rights.`] },
      { h: '9. Updates', p: ['This policy may change. The “last updated” date above marks the current version.'] },
    ],
  },

  refund: {
    path: '/refund-policy/',
    title: 'Refund Policy',
    seoTitle: 'SWIPTV | Refund Policy: 5-Day Window for Technical Faults',
    metaDescription: 'SWIPTV refund policy: report a technical fault within 5 days of purchase and, if support cannot solve it, you can request a refund. Conditions explained.',
    description: 'When a SWIPTV subscription can be refunded, and how to ask.',
    sections: [
      { h: '1. Check before you pay', p: ['Read the [install guide](/installation/) for your device and ask the team about compatibility or particular channels before paying. A [free trial](/free-trial/) is available on request and removes most surprises.'] },
      { h: `2. ${facts.refundWindowDays ? `The ${facts.refundWindowDays}-day window` : 'Resolution period'}`, p: [facts.refundWindowDays ? `If a technical fault stops you using the service after activation, tell the team within ${facts.refundWindowDays} days of purchase. If we cannot repair it in that time, you may ask for a refund.` : 'The team confirms the refund period in writing when you order.', 'To ask for a refund, write to us on [WhatsApp](/contact/) with your order details and a short description of the fault.'] },
      { h: '3. Cases not covered', p: ['Refunds cover faults on our side that support cannot solve. They usually do not apply when the cause is an internet line below the recommended speed, a device that cannot run a suitable player, or a change of mind after the service worked as described.'] },
      { h: '4. Let us try a fix first', p: ['Most problems, such as [login errors](/support/troubleshooting/#login-error), choosing a player or [buffering](/blog/fix-iptv-buffering/), are quick to solve. Please let the team help before a refund is processed.'] },
      { h: '5. Paying the refund out', p: ['Approved refunds return through the original payment method where possible. How long that takes depends on the method.'] },
      { h: '6. Your statutory rights', p: ['This policy does not restrict any rights you hold under consumer protection law.'] },
    ],
  },

  dmca: {
    path: '/dmca/',
    title: 'DMCA & Copyright Policy',
    seoTitle: 'SWIPTV | DMCA & Copyright Policy: Notices & Counter-Notices',
    metaDescription: 'SWIPTV DMCA and copyright policy: how rights holders send a notice, what it must include, how counter-notices work and how repeat infringers are handled.',
    description: 'How rights holders can raise a copyright concern with SWIPTV, and how counter-notices work.',
    sections: [
      { h: '1. Our approach', p: ['SWIPTV respects the rights of content owners and expects customers to do the same. We review each copyright notice and act on valid ones, which may mean removing or disabling access to the material concerned.'] },
      { h: '2. Sending a notice', p: [`Send notices to us on [WhatsApp](/contact/)${emailLine}. Designated agent and postal address: ${placeholder('Copyright agent name and address')}. A notice should include:`], list: ['A physical or electronic signature of the rights holder or of a person authorised to act on its behalf', 'A description of the copyrighted work you believe has been infringed', 'The material or channel concerned, described precisely enough for us to find it', 'Your full name, postal address, phone number and email address', 'A statement that you believe in good faith that the use is not authorised by the rights holder, its agent or the law', 'A statement, under penalty of perjury, that the notice is accurate and that you may act for the rights holder'] },
      { h: '3. Counter-notices', p: ['If you believe material was removed by mistake, you may send a counter-notice with your contact details, a description of the material, a statement under penalty of perjury that it was removed in error, and your consent to the jurisdiction of the relevant court.'] },
      { h: '4. Repeat infringers', p: ['We may suspend or end the subscriptions of users who infringe copyright more than once.'] },
      { h: '5. Trademarks', p: ['Names of devices, apps and channels on this website belong to their owners and appear only to describe [compatibility](/devices/). Naming them does not imply endorsement.'] },
    ],
  },
};
