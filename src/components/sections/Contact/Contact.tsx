import { FormEvent, useState } from 'react';
import { socials } from '@/data/personals';
import { ArrowRight, ExternalIcon, MailIcon } from '@/components/common/Icons';
import { Logo } from '@/components/common/Logo';
import { Reveal } from '@/components/common/Reveal';
import { SectionHeader } from '@/components/common/SectionHeader';
import { SocialIcon } from '@/components/common/SocialIcon';
import './Contact.css';

const EMAIL_ADDRESS = 'subhamsaha2711@gmail.com';

export function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState<string | null>(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL_ADDRESS);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setStatus(`Email: ${EMAIL_ADDRESS}`);
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatus('Please fill in your name, email, and message.');
      return;
    }

    const subject = encodeURIComponent(`Portfolio Inquiry from ${name.trim()}`);
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`,
    );

    window.location.href = `mailto:${EMAIL_ADDRESS}?subject=${subject}&body=${body}`;
    setStatus('Opening your mail client with your message ready.');
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <section id="contact" className="portfolio-section section--light contact">
      <div className="section-inner">
        <SectionHeader
          eyebrow="08 / Contact"
          title="Let's Build Something Together"
          subtitle="Available for full-stack engineering roles, freelance product builds, and technical collaborations."
        />

        <div className="contact__grid">
          <Reveal className="contact__left">
            <div className="contact__email-box">
              <div className="contact__email-meta">
                <MailIcon size={18} />
                <span>Direct Email</span>
              </div>
              <a href={`mailto:${EMAIL_ADDRESS}`} className="contact__email-address">
                {EMAIL_ADDRESS}
              </a>
              <button
                type="button"
                className="btn btn--outline contact__copy-btn"
                onClick={handleCopyEmail}
              >
                {copied ? 'Copied to Clipboard' : 'Copy Email'}
              </button>
            </div>

            <div className="contact__socials-grid" aria-label="All social channels">
              {socials.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target={social.href.startsWith('mailto:') ? undefined : '_blank'}
                  rel={
                    social.href.startsWith('mailto:')
                      ? undefined
                      : 'noreferrer noopener'
                  }
                  className="contact__social-card"
                >
                  <div className="contact__social-top">
                    <SocialIcon name={social.name} size={17} />
                    <ExternalIcon size={12} />
                  </div>
                  <div className="contact__social-name">{social.name}</div>
                  <div className="contact__social-handle">{social.handle}</div>
                </a>
              ))}
            </div>
          </Reveal>

          <Reveal delayMs={100} className="contact__right">
            <form className="contact__form" onSubmit={handleSubmit} noValidate>
              <h3 className="contact__form-title">Send a Message</h3>

              <label className="contact__field">
                <span>Your Name</span>
                <input
                  type="text"
                  name="name"
                  placeholder="Jane Doe"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </label>

              <label className="contact__field">
                <span>Your Email</span>
                <input
                  type="email"
                  name="email"
                  placeholder="jane@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </label>

              <label className="contact__field">
                <span>Message</span>
                <textarea
                  name="message"
                  rows={5}
                  placeholder="Tell me about your project or idea..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                />
              </label>

              {status && (
                <p className="contact__status" role="status">
                  {status}
                </p>
              )}

              <button type="submit" className="btn btn--primary contact__submit">
                <span>Send Message</span>
                <ArrowRight size={15} />
              </button>
            </form>
          </Reveal>
        </div>

        <footer className="contact__footer">
          <div className="contact__footer-brand">
            <Logo size={28} invert />
            <span>Subham Saha · Kolkata, India</span>
          </div>
          <a href="#hero" className="contact__top-link">
            Back to Top ↑
          </a>
        </footer>
      </div>
    </section>
  );
}
