import Link from 'next/link';
import Logo from './Logo';
import WhatsAppButton from './WhatsAppButton';
import { footerNav } from '@/data/navigation';
import { whatsappMessages } from '@/config/site';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="footer-strip" aria-hidden="true" />
      <div className="container">
        <div className="footer-top">
          <div>
            <p className="footer-top__title">Not sure which plan fits your home?</p>
            <p>Send your TV model and the channels you follow. Someone from the team replies on WhatsApp, day or night.</p>
          </div>
          <WhatsAppButton message={whatsappMessages.footer}>Ask on WhatsApp</WhatsAppButton>
        </div>
        <div className="footer-main">
          <div className="footer-brand">
            <Logo />
            <p>
              <Link href="/">ChannelMoa</Link> sells an IPTV subscription built around <Link href="/channels/">50,000+ live channels</Link> and a 200,000+ title VOD library, ready for the TV, stick, phone or laptop you own. <Link href="/pricing/">Prices begin at $35</Link> for three months, with <Link href="/support/">help on WhatsApp</Link> around the clock.
            </p>
            <ul className="footer-region" aria-label="Where we serve viewers">
              <li>USA</li>
              <li>Canada</li>
              <li>Europe</li>
            </ul>
          </div>
          {footerNav.map((col) => (
            <nav key={col.title} className="footer-col" aria-label={`${col.title} links`}>
              <p className="footer-col__title">{col.title}</p>
              <ul>
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href}>{l.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="footer-bottom">
          <p>© {year} ChannelMoa. Every right reserved.</p>
          <p>Names of devices, apps and channels belong to their owners and appear here only to explain what works with what.</p>
        </div>
      </div>
    </footer>
  );
}
