import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react';
import { SITE } from '../data/siteData';
import { IT_SERVICES, MARKETING_SERVICES } from '../data/servicesData';
import './Header.css';

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 14);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMegaOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  return (
    <>
      <header className={`fdm-header${scrolled ? ' is-scrolled' : ''}`}>
        <div className="container fdm-header__inner">
          <Link to="/" className="fdm-brand">
            <img
              src={SITE.founder.logo}
              alt="FDM — Fenil Digital Marketing Logo"
              width={44}
              height={44}
              className="fdm-brand__logo"
            />
            <span className="fdm-brand__text">
              <span className="fdm-brand__name">FENIL DIGITAL MARKETING</span>
              <span className="fdm-brand__sub">All-In-One Solutions</span>
            </span>
          </Link>

          <nav className="fdm-nav" aria-label="Main Navigation">
            <Link to="/" className={`fdm-nav__link${pathname === '/' ? ' is-active' : ''}`}>
              Home
            </Link>
            <Link to="/about" className={`fdm-nav__link${pathname === '/about' ? ' is-active' : ''}`}>
              About Us
            </Link>

            <div
              className="fdm-mega-wrap"
              onMouseEnter={() => setMegaOpen(true)}
              onMouseLeave={() => setMegaOpen(false)}
            >
              <Link
                to="/services"
                className={`fdm-nav__link${pathname.startsWith('/services') ? ' is-active' : ''}`}
                aria-expanded={megaOpen}
                onFocus={() => setMegaOpen(true)}
              >
                Services <ChevronDown size={15} />
              </Link>
              {megaOpen && (
                <div className="fdm-mega" role="region" aria-label="All IT & Digital Marketing Services">
                  <div>
                    <div className="fdm-mega__col-title">IT Engineering (8 Pages)</div>
                    <div className="fdm-mega__list">
                      {IT_SERVICES.map((s) => (
                        <Link key={s.slug} to={`/services/${s.slug}`} className="fdm-mega__item">
                          <span>{s.shortTitle}</span>
                          <ArrowUpRight size={14} />
                        </Link>
                      ))}
                    </div>
                  </div>
                  <div>
                    <div className="fdm-mega__col-title">Digital Marketing (8 Pages)</div>
                    <div className="fdm-mega__list">
                      {MARKETING_SERVICES.map((s) => (
                        <Link key={s.slug} to={`/services/${s.slug}`} className="fdm-mega__item">
                          <span>{s.shortTitle}</span>
                          <ArrowUpRight size={14} />
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            <Link to="/contact" className={`fdm-nav__link${pathname === '/contact' ? ' is-active' : ''}`}>
              Contact
            </Link>
          </nav>

          <div className="fdm-controls">
            <Link
              to="/contact"
              className="btn btn--primary fdm-header__cta"
              style={{ padding: '0 20px', fontSize: '13.5px' }}
            >
              Start Project <ArrowUpRight size={15} />
            </Link>

            <button
              type="button"
              className="fdm-menu-btn"
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              onClick={() => setMobileOpen((v) => !v)}
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {mobileOpen && (
        <div className="fdm-mobile-drawer" role="dialog" aria-label="Mobile Navigation">
          <div style={{ display: 'grid', gap: '8px' }}>
            <Link to="/" className="btn btn--glass" style={{ justifyContent: 'space-between' }}>Home <ArrowUpRight size={16} /></Link>
            <Link to="/about" className="btn btn--glass" style={{ justifyContent: 'space-between' }}>About Us (Founder) <ArrowUpRight size={16} /></Link>
            <Link to="/services" className="btn btn--glass" style={{ justifyContent: 'space-between' }}>All 16 Services <ArrowUpRight size={16} /></Link>
            <Link to="/contact" className="btn btn--primary" style={{ justifyContent: 'space-between' }}>Contact Us <ArrowUpRight size={16} /></Link>
          </div>
          <div>
            <div className="fdm-mega__col-title">IT Engineering Services</div>
            <div className="fdm-mega__list">
              {IT_SERVICES.map((s) => (
                <Link key={s.slug} to={`/services/${s.slug}`} className="fdm-mega__item">
                  <span>{s.shortTitle}</span>
                  <ArrowUpRight size={14} />
                </Link>
              ))}
            </div>
          </div>
          <div>
            <div className="fdm-mega__col-title">Digital Marketing Services</div>
            <div className="fdm-mega__list">
              {MARKETING_SERVICES.map((s) => (
                <Link key={s.slug} to={`/services/${s.slug}`} className="fdm-mega__item">
                  <span>{s.shortTitle}</span>
                  <ArrowUpRight size={14} />
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
