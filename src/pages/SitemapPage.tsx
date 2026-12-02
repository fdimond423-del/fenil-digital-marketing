import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ExternalLink, ShieldCheck } from 'lucide-react';
import { SITE } from '../data/siteData';
import { IT_SERVICES, MARKETING_SERVICES } from '../data/servicesData';
import { useInnerPageMotion } from '../motion/useInnerPageMotion';
import { ScrambleText, SplitLineReveal, SpringCounter } from '../components/MotionPrimitives';
import { InnerHeroBackdrop, TiltGlassCard } from '../components/StudioMotionElements';
import { PageSeo } from '../components/PageSeo';

export function SitemapPage() {
  const rootRef = useRef<HTMLDivElement>(null);
  useInnerPageMotion(rootRef);

  return (
    <div ref={rootRef} style={{ position: 'relative', overflowX: 'clip', paddingTop: 'calc(var(--nav-h) + 48px)', paddingBottom: '96px' }}>
      <InnerHeroBackdrop />

      <PageSeo
        title="HTML Sitemap, Internal Link Graph & White-Hat SEO Authority | FDM"
        description="Complete crawlable HTML sitemap for all 21 pages of Fenil Digital Marketing, plus external standard references and white-hat backlink engineering roadmap."
        path="/sitemap"
      />

      <div className="container" style={{ position: 'relative', zIndex: 2, display: 'grid', gap: '48px' }}>
        <div style={{ display: 'grid', gap: '14px', maxWidth: '800px' }}>
          <span className="eyebrow"><ScrambleText text="SEO ARCHITECTURE & CRAWL HUB" /></span>
          <SplitLineReveal
            lines={['HTML Sitemap &', 'Authority Hub.']}
            className="display"
            style={{ fontSize: 'clamp(32px, 4.4vw, 56px)' }}
          />
          <p style={{ color: 'var(--text-muted)', fontSize: '16px' }}>
            Every core route, IT service page, and Digital Marketing service page is interlinked cleanly here and paired
            with <code>/sitemap.xml</code>, <code>/robots.txt</code>, <code>/llms.txt</code>, and active{' '}
            <code>Schema.org</code> JSON-LD.
          </p>
        </div>

        {/* Live Telemetry Counters */}
        <section className="js-reveal-band" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 180px), 1fr))', gap: '16px' }}>
          <TiltGlassCard className="js-reveal-item" style={{ padding: '20px 24px', borderRadius: 'var(--radius-m)' }}>
            <div className="display" style={{ fontSize: '34px', color: 'var(--accent-bright)' }}>
              <SpringCounter to={21} />
            </div>
            <div style={{ fontSize: '13px', color: 'var(--text-muted)' }}>Indexed Web Routes</div>
          </TiltGlassCard>
          <TiltGlassCard className="js-reveal-item" style={{ padding: '20px 24px', borderRadius: 'var(--radius-m)' }}>
            <div className="display" style={{ fontSize: '34px', color: 'var(--text-pure)' }}>
              <SpringCounter to={16} />
            </div>
            <div style={{ fontSize: '13px', color: 'var(--text-muted)' }}>Deep Service Blueprints</div>
          </TiltGlassCard>
          <TiltGlassCard className="js-reveal-item" style={{ padding: '20px 24px', borderRadius: 'var(--radius-m)' }}>
            <div className="display" style={{ fontSize: '34px', color: 'var(--text-pure)' }}>
              <SpringCounter to={3} />
            </div>
            <div style={{ fontSize: '13px', color: 'var(--text-muted)' }}>Crawler Feeds (XML / Robots / LLMs)</div>
          </TiltGlassCard>
        </section>

        {/* All 21 Internal Routes (3D Tilt Spotlight Panels) */}
        <section className="js-reveal-band" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))', gap: '20px' }}>
          <TiltGlassCard className="js-reveal-item" style={{ padding: '24px', borderRadius: 'var(--radius-m)' }}>
            <div style={{ display: 'grid', gap: '4px', alignContent: 'start' }}>
              <h2 style={{ fontSize: '17px', fontWeight: 700, color: 'var(--accent-bright)', marginBottom: '8px' }}>Core Pages (5)</h2>
              <Link to="/" className="fdm-row-link"><span>Home (/)</span><ArrowUpRight size={14} /></Link>
              <Link to="/about" className="fdm-row-link"><span>About Us &amp; Founder (/about)</span><ArrowUpRight size={14} /></Link>
              <Link to="/services" className="fdm-row-link"><span>All Services Hub (/services)</span><ArrowUpRight size={14} /></Link>
              <Link to="/contact" className="fdm-row-link"><span>Contact Us (/contact)</span><ArrowUpRight size={14} /></Link>
              <Link to="/sitemap" className="fdm-row-link"><span>HTML Sitemap (/sitemap)</span><ArrowUpRight size={14} /></Link>
            </div>
          </TiltGlassCard>

          <TiltGlassCard className="js-reveal-item" style={{ padding: '24px', borderRadius: 'var(--radius-m)' }}>
            <div style={{ display: 'grid', gap: '2px', alignContent: 'start' }}>
              <h2 style={{ fontSize: '17px', fontWeight: 700, color: 'var(--accent-bright)', marginBottom: '8px' }}>IT Services (8)</h2>
              {IT_SERVICES.map((s) => (
                <Link key={s.slug} to={`/services/${s.slug}`} className="fdm-row-link" style={{ fontSize: '14px' }}>
                  <span>{s.title}</span><ArrowUpRight size={14} />
                </Link>
              ))}
            </div>
          </TiltGlassCard>

          <TiltGlassCard className="js-reveal-item" style={{ padding: '24px', borderRadius: 'var(--radius-m)' }}>
            <div style={{ display: 'grid', gap: '2px', alignContent: 'start' }}>
              <h2 style={{ fontSize: '17px', fontWeight: 700, color: 'var(--accent-bright)', marginBottom: '8px' }}>Digital Marketing (8)</h2>
              {MARKETING_SERVICES.map((s) => (
                <Link key={s.slug} to={`/services/${s.slug}`} className="fdm-row-link" style={{ fontSize: '14px' }}>
                  <span>{s.title}</span><ArrowUpRight size={14} />
                </Link>
              ))}
            </div>
          </TiltGlassCard>
        </section>

        {/* Honest White-Hat Backlink Roadmap */}
        <section className="js-reveal-band">
          <TiltGlassCard className="js-reveal-item" style={{ padding: '30px', borderRadius: 'var(--radius-l)', borderColor: 'var(--accent-border)' }}>
            <div style={{ display: 'grid', gap: '16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--accent-bright)', fontWeight: 700 }}>
                <ShieldCheck size={20} /> Safe 1,000+ White-Hat Backlink &amp; Brand Authority Playbook
              </div>
              <p style={{ color: 'var(--text-muted)', fontSize: '14.5px' }}>
                Real backlinks live on external third-party websites pointing to your live domain—automated spam backlink
                blasts trigger Google manual/algorithmic penalties. To safely build toward 1,000+ referring links after
                deploying your domain:
              </p>
              <ul style={{ margin: 0, paddingLeft: '18px', display: 'grid', gap: '8px', fontSize: '14px', color: 'var(--text-main)' }}>
                <li>Publish open-source GitHub motion/UI kits &amp; templates linking back to <code>fenildigitalmarketing.com</code>.</li>
                <li>Launch free embeddable micro-tools (SEO Checklist, Core Web Vitals Calculator, Schema Validator) for natural editorial citations.</li>
                <li>Submit verified founder &amp; agency profiles (Google Business Profile, Clutch, DesignRush, GitHub, LinkedIn, Product Hunt, YouTube).</li>
                <li>Run Digital PR &amp; guest articles leveraging Fenil’s authentic 18-year-old Full-Stack Founder story.</li>
              </ul>
            </div>
          </TiltGlassCard>
        </section>

        {/* External Standards */}
        <section className="js-reveal-band" style={{ display: 'grid', gap: '14px' }}>
          <h2 className="js-reveal-item" style={{ fontSize: '20px', fontWeight: 700 }}>External Authority Links</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))', gap: '12px' }}>
            {SITE.authorityExternalLinks.map((ext) => (
              <a
                key={ext.url}
                href={ext.url}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-panel spotlight-panel js-reveal-item"
                style={{ padding: '18px', minHeight: '84px', borderRadius: 'var(--radius-m)', textDecoration: 'none', display: 'grid', gap: '4px' }}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontWeight: 700, color: 'var(--accent-bright)' }}>
                  {ext.name} <ExternalLink size={14} />
                </span>
                <span style={{ fontSize: '13px', color: 'var(--text-muted)' }}>{ext.note}</span>
              </a>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
