import { useRef, useState, type FormEvent } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { ArrowUpRight, CheckCircle2, Loader2, Mail, MessageSquare, Phone, Send } from 'lucide-react';
import { SITE } from '../data/siteData';
import { SERVICES } from '../data/servicesData';
import { useInnerPageMotion } from '../motion/useInnerPageMotion';
import { MagneticAction, ScrambleText, SplitLineReveal } from '../components/MotionPrimitives';
import { InnerHeroBackdrop, TiltGlassCard } from '../components/StudioMotionElements';
import { PageSeo } from '../components/PageSeo';

type SubmitState = 'idle' | 'submitting' | 'sent' | 'fallback';

export function ContactPage() {
  const [params] = useSearchParams();
  const initialService = params.get('service') || SERVICES[0].title;
  const rootRef = useRef<HTMLDivElement>(null);

  useInnerPageMotion(rootRef);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(initialService);
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<SubmitState>('idle');

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    mainEntity: {
      '@type': 'Organization',
      name: SITE.brand,
      telephone: SITE.phoneDisplay,
      email: SITE.email,
    },
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (status === 'submitting') return;
    setStatus('submitting');

    try {
      const res = await fetch(`https://formsubmit.co/ajax/${SITE.email}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name,
          phone,
          email,
          service,
          message,
          _subject: `FDM Inquiry (${service}) — ${name}`,
          _replyto: email,
          _template: 'table',
          _captcha: 'false',
        }),
      });

      if (!res.ok) {
        setStatus('fallback');
        return;
      }

      const data = await res.json().catch(() => null);
      if (data && (data.success === true || data.success === 'true')) {
        setStatus('sent');
      } else {
        setStatus('fallback');
      }
    } catch {
      setStatus('fallback');
    }
  };

  const whatsappBody = encodeURIComponent(
    `Hi Fenil! I'm ${name || 'a prospective client'} (${phone || 'N/A'}, ${email || 'N/A'}). I'm interested in: ${service}. Details: ${message || 'Let’s discuss my project.'}`,
  );
  const mailtoBody = encodeURIComponent(
    `Name: ${name}\nPhone: ${phone}\nEmail: ${email}\nService: ${service}\n\nProject Details:\n${message}`,
  );

  const fieldStyle = {
    width: '100%',
    minHeight: '46px',
    padding: '12px 14px',
    borderRadius: '12px',
    border: '1px solid var(--border-medium)',
    background: 'rgba(255,255,255,0.03)',
    color: 'var(--text-pure)',
    fontSize: '14.5px',
    fontFamily: 'inherit',
  };

  return (
    <div ref={rootRef} style={{ position: 'relative', overflowX: 'clip', paddingTop: 'calc(var(--nav-h) + 48px)', paddingBottom: '96px' }}>
      <InnerHeroBackdrop />

      <PageSeo
        title="Contact Us — Call +91 82000 95497 | Fenil Digital Marketing (FDM)"
        description="Contact Fenil Digital Marketing directly. Call or WhatsApp +91 82000 95497 or email fdimond423@gmail.com to launch your custom web, 3D motion, AI, SEO, or ad campaign."
        path="/contact"
        schema={schema}
      />

      <div className="container" style={{ position: 'relative', zIndex: 2, display: 'grid', gap: '48px' }}>
        <div style={{ display: 'grid', gap: '16px', maxWidth: '720px' }}>
          <span className="eyebrow"><ScrambleText text="DIRECT FOUNDER ACCESS" /></span>
          <SplitLineReveal
            lines={['Let’s Build', 'Your Next Leap.']}
            className="display"
            style={{ fontSize: 'clamp(34px, 4.8vw, 60px)' }}
          />
          <p style={{ color: 'var(--text-muted)', fontSize: '16px' }}>
            Speak straight with {SITE.founder.name} ({SITE.founder.role}, Age {SITE.founder.age}). No middlemen—just
            honest technical architecture and measurable marketing execution.
          </p>
        </div>

        <div className="js-reveal-band" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))', gap: '28px', alignItems: 'start' }}>
          {/* Direct Channels */}
          <div style={{ display: 'grid', gap: '18px' }}>
            <TiltGlassCard className="js-reveal-item" style={{ padding: '26px', borderRadius: 'var(--radius-m)' }}>
              <div style={{ display: 'grid', gap: '16px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                  <img
                    src={SITE.founder.photo}
                    alt={SITE.founder.name}
                    width={60}
                    height={60}
                    style={{ width: '60px', height: '60px', borderRadius: '14px', objectFit: 'cover' }}
                  />
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '17px' }}>{SITE.founder.name}</div>
                    <div style={{ fontSize: '13px', color: 'var(--accent-bright)' }}>Founder &amp; CEO · FDM</div>
                  </div>
                </div>

                <MagneticAction href={SITE.phoneHref} variant="primary" className="fdm-full-btn">
                  <Phone size={17} /> Call: {SITE.phoneDisplay} ({SITE.phoneRaw})
                </MagneticAction>
                <MagneticAction href={SITE.whatsappHref} variant="glass">
                  <MessageSquare size={17} color="#ff7a00" /> WhatsApp Direct Chat
                </MagneticAction>
                <MagneticAction href={SITE.emailHref} variant="glass">
                  <Mail size={17} color="#ff7a00" /> {SITE.email}
                </MagneticAction>
              </div>
            </TiltGlassCard>

            <TiltGlassCard className="js-reveal-item" style={{ padding: '24px', borderRadius: 'var(--radius-m)' }}>
              <div style={{ display: 'grid', gap: '4px' }}>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--accent-bright)', marginBottom: '6px' }}>
                  QUICK NAVIGATION
                </div>
                <Link to="/services" className="fdm-row-link" style={{ fontSize: '14px' }}>
                  <span>Browse All 16 IT &amp; Marketing Services</span>
                  <ArrowUpRight size={15} />
                </Link>
                <Link to="/about" className="fdm-row-link" style={{ fontSize: '14px' }}>
                  <span>Meet Founder Fenil Limbachiya</span>
                  <ArrowUpRight size={15} />
                </Link>
                <Link to="/sitemap" className="fdm-row-link" style={{ fontSize: '14px' }}>
                  <span>HTML Sitemap &amp; SEO Hub</span>
                  <ArrowUpRight size={15} />
                </Link>
              </div>
            </TiltGlassCard>
          </div>

          {/* Interactive Email-Connected Brief Form */}
          <TiltGlassCard disableTilt className="js-reveal-item" style={{ padding: '30px', borderRadius: 'var(--radius-l)' }}>
            {status === 'sent' ? (
              <div style={{ display: 'grid', gap: '16px' }}>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', color: 'var(--accent-bright)', fontWeight: 700, fontSize: '18px' }}>
                  <CheckCircle2 size={22} /> Inquiry Sent to {SITE.email}!
                </div>
                <p style={{ color: 'var(--text-muted)', fontSize: '15px' }}>
                  Your brief for <strong style={{ color: 'var(--text-pure)' }}>{service}</strong> has been transmitted
                  directly to <strong style={{ color: 'var(--text-pure)' }}>{SITE.email}</strong> via FormSubmit.
                  Want an even faster response right now? Message Fenil on WhatsApp:
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                  <a
                    href={`https://wa.me/918200095497?text=${whatsappBody}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--primary"
                  >
                    Also Ping on WhatsApp <Send size={15} />
                  </a>
                  <button
                    type="button"
                    onClick={() => setStatus('idle')}
                    className="btn btn--glass"
                  >
                    Send Another Brief
                  </button>
                </div>
              </div>
            ) : status === 'fallback' ? (
              <div style={{ display: 'grid', gap: '16px' }}>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', color: 'var(--accent-bright)', fontWeight: 700 }}>
                  <Mail size={20} /> Complete Dispatch to {SITE.email}
                </div>
                <p style={{ color: 'var(--text-muted)', fontSize: '15px' }}>
                  Your brief details are ready. Send immediately via your email client to{' '}
                  <strong style={{ color: 'var(--text-pure)' }}>{SITE.email}</strong> or direct WhatsApp:
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                  <a
                    href={`mailto:${SITE.email}?subject=${encodeURIComponent(`FDM Inquiry: ${service}`)}&body=${mailtoBody}`}
                    className="btn btn--primary"
                  >
                    Open Email to {SITE.email} <Mail size={15} />
                  </a>
                  <a
                    href={`https://wa.me/918200095497?text=${whatsappBody}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--glass"
                  >
                    Send via WhatsApp <Send size={15} />
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => setStatus('idle')}
                  className="btn btn--glass"
                  style={{ justifySelf: 'start', marginTop: '4px' }}
                >
                  Edit Inquiry Details
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '16px' }}>
                <h2 style={{ fontSize: '22px', fontWeight: 700 }}>Start Your Project Brief</h2>

                <label style={{ display: 'grid', gap: '6px', fontSize: '13px', fontWeight: 600 }}>
                  Your Name
                  <input required value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Aarav Patel" style={fieldStyle} />
                </label>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 180px), 1fr))', gap: '14px' }}>
                  <label style={{ display: 'grid', gap: '6px', fontSize: '13px', fontWeight: 600 }}>
                    Phone / WhatsApp
                    <input required type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+91 98..." style={fieldStyle} />
                  </label>
                  <label style={{ display: 'grid', gap: '6px', fontSize: '13px', fontWeight: 600 }}>
                    Email Address
                    <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@company.com" style={fieldStyle} />
                  </label>
                </div>

                <label style={{ display: 'grid', gap: '6px', fontSize: '13px', fontWeight: 600 }}>
                  Primary Service Needed
                  <select value={service} onChange={(e) => setService(e.target.value)} style={{ ...fieldStyle, background: '#0e0e14' }}>
                    {SERVICES.map((s) => (
                      <option key={s.slug} value={s.title}>
                        {s.categoryLabel} — {s.title}
                      </option>
                    ))}
                  </select>
                </label>

                <label style={{ display: 'grid', gap: '6px', fontSize: '13px', fontWeight: 600 }}>
                  Project Goals &amp; Timeline
                  <textarea
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell Fenil what you want to build or scale..."
                    style={fieldStyle}
                  />
                </label>

                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="btn btn--primary"
                  style={{ marginTop: '4px' }}
                >
                  {status === 'submitting' ? (
                    <>
                      Sending to {SITE.email}... <Loader2 size={16} />
                    </>
                  ) : (
                    <>
                      Send Brief to {SITE.email} <Send size={16} />
                    </>
                  )}
                </button>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--text-dim)' }}>
                  DIRECT INBOX DISPATCH: {SITE.email} · BACKUP VIA WHATSAPP {SITE.phoneDisplay}
                </span>
              </form>
            )}
          </TiltGlassCard>
        </div>
      </div>
    </div>
  );
}
