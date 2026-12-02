import { Link } from 'react-router-dom';
import { ArrowUp, Mail, Phone, ExternalLink } from 'lucide-react';
import { SITE } from '../data/siteData';
import { IT_SERVICES, MARKETING_SERVICES } from '../data/servicesData';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: document.documentElement.dataset.motion === 'off' ? 'auto' : 'smooth' });
  };

  return (
    <footer
      style={{
        borderTop: '1px solid var(--border-subtle)',
        background: 'linear-gradient(180deg, var(--bg-surface) 0%, #020203 100%)',
        paddingBlock: '72px 36px',
      }}
    >
      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))',
            gap: '40px',
            paddingBottom: '48px',
            borderBottom: '1px solid var(--border-subtle)',
          }}
        >
          {/* Brand Column */}
          <div style={{ display: 'grid', gap: '16px', alignContent: 'start' }}>
            <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '12px', textDecoration: 'none' }}>
              <img
                src={SITE.founder.logo}
                alt="FDM Logo"
                width={52}
                height={52}
                style={{ borderRadius: '50%', border: '1px solid var(--accent-border)' }}
              />
              <div>
                <div className="display" style={{ fontSize: '18px' }}>{SITE.brand}</div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--accent-bright)' }}>
                  {SITE.tagline}
                </div>
              </div>
            </Link>
            <p style={{ color: 'var(--text-muted)', fontSize: '14px', maxWidth: '34ch' }}>
              Led by {SITE.founder.age}-year-old {SITE.founder.role} {SITE.founder.name}. Full-stack IT engineering,
              GSAP/WebGL motion websites, and ROI-driven SEO &amp; performance marketing.
            </p>
            <div style={{ display: 'grid', gap: '4px', fontSize: '14px' }}>
              <a href={SITE.phoneHref} className="fdm-footer-link" style={{ color: 'var(--text-pure)' }}>
                <Phone size={15} color="#ff7a00" /> {SITE.phoneDisplay}
              </a>
              <a href={SITE.emailHref} className="fdm-footer-link" style={{ color: 'var(--text-pure)' }}>
                <Mail size={15} color="#ff7a00" /> {SITE.email}
              </a>
            </div>
          </div>

          {/* IT Services Column (Internal Links) */}
          <div>
            <h3 style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--accent-bright)', marginBottom: '10px' }}>
              IT Services
            </h3>
            <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', fontSize: '14px' }}>
              {IT_SERVICES.map((s) => (
                <li key={s.slug}>
                  <Link to={`/services/${s.slug}`} className="fdm-footer-link">
                    {s.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Digital Marketing Column (Internal Links) */}
          <div>
            <h3 style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--accent-bright)', marginBottom: '10px' }}>
              Digital Marketing
            </h3>
            <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', fontSize: '14px' }}>
              {MARKETING_SERVICES.map((s) => (
                <li key={s.slug}>
                  <Link to={`/services/${s.slug}`} className="fdm-footer-link">
                    {s.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Navigation + External Standards */}
          <div style={{ display: 'grid', gap: '20px', alignContent: 'start' }}>
            <div>
              <h3 style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--accent-bright)', marginBottom: '10px' }}>
                Company &amp; SEO
              </h3>
              <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', fontSize: '14px' }}>
                <li><Link to="/" className="fdm-footer-link">Home</Link></li>
                <li><Link to="/about" className="fdm-footer-link">About Us &amp; Founder</Link></li>
                <li><Link to="/services" className="fdm-footer-link">All 16 Services Hub</Link></li>
                <li><Link to="/contact" className="fdm-footer-link">Contact Us</Link></li>
                <li><Link to="/sitemap" className="fdm-footer-link">HTML Sitemap &amp; SEO Hub</Link></li>
              </ul>
            </div>

            <div>
              <h4 style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--text-dim)', marginBottom: '8px' }}>
                Standards We Build By
              </h4>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {SITE.authorityExternalLinks.slice(0, 4).map((ext) => (
                  <a
                    key={ext.url}
                    href={ext.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '5px',
                      minHeight: '44px',
                      padding: '0 14px',
                      borderRadius: '999px',
                      border: '1px solid var(--border-subtle)',
                      fontSize: '12px',
                      color: 'var(--text-muted)',
                      textDecoration: 'none',
                    }}
                  >
                    {ext.name.split(' ')[0]} <ExternalLink size={11} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '16px',
            paddingTop: '28px',
            fontSize: '13px',
            color: 'var(--text-dim)',
          }}
        >
          <span>© {new Date().getFullYear()} {SITE.brand}. Founded by {SITE.founder.name} (Age {SITE.founder.age}).</span>
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Scroll back to top"
            className="btn btn--glass"
            style={{ minHeight: '44px', padding: '0 18px', fontSize: '12.5px' }}
          >
            Back to top <ArrowUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  );
}
