import { useEffect, useRef, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, CheckCircle2, ChevronDown, ExternalLink } from 'lucide-react';
import { SITE } from '../data/siteData';
import { serviceBySlug, SERVICES } from '../data/servicesData';
import { useInnerPageMotion } from '../motion/useInnerPageMotion';
import { MagneticAction, ScrambleText, SplitLineReveal } from '../components/MotionPrimitives';
import { TiltServiceCard } from '../components/TiltServiceCard';
import { ExecutionSnakeSvg, InnerHeroBackdrop, TiltGlassCard } from '../components/StudioMotionElements';
import { PageSeo } from '../components/PageSeo';
import { ServiceIcon } from '../components/ServiceIcon';

export function ServiceDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const service = slug ? serviceBySlug(slug) : undefined;
  const rootRef = useRef<HTMLDivElement>(null);
  const [openFaq, setOpenFaq] = useState<number>(0);

  useInnerPageMotion(rootRef, slug || '');

  useEffect(() => {
    setOpenFaq(0);
  }, [slug]);

  if (!service) {
    return <Navigate to="/services" replace />;
  }

  const related = service.relatedSlugs
    .map((s) => SERVICES.find((x) => x.slug === s))
    .filter((x): x is NonNullable<typeof x> => Boolean(x));

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        name: service.title,
        serviceType: service.categoryLabel,
        description: service.citableSummary,
        provider: {
          '@type': 'Organization',
          name: SITE.brand,
          url: SITE.domain,
          telephone: SITE.phoneDisplay,
          email: SITE.email,
        },
        url: `${SITE.domain}/services/${service.slug}`,
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE.domain}/` },
          { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE.domain}/services` },
          { '@type': 'ListItem', position: 3, name: service.title, item: `${SITE.domain}/services/${service.slug}` },
        ],
      },
    ],
  };

  return (
    <div key={service.slug} ref={rootRef} style={{ position: 'relative', overflowX: 'clip', paddingTop: 'calc(var(--nav-h) + 42px)', paddingBottom: '96px' }}>
      <InnerHeroBackdrop />

      <PageSeo
        title={service.metaTitle}
        description={service.metaDescription}
        path={`/services/${service.slug}`}
        schema={schema}
      />

      <div className="container" style={{ position: 'relative', zIndex: 2, display: 'grid', gap: '56px' }}>
        {/* Breadcrumb (>=44px Touch Height) */}
        <nav aria-label="Breadcrumb" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '6px', fontSize: '13px', color: 'var(--text-dim)' }}>
          <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', minHeight: '44px', paddingInline: '6px', color: 'var(--text-muted)', textDecoration: 'none' }}>Home</Link>
          <span>/</span>
          <Link to="/services" style={{ display: 'inline-flex', alignItems: 'center', minHeight: '44px', paddingInline: '6px', color: 'var(--text-muted)', textDecoration: 'none' }}>Services</Link>
          <span>/</span>
          <span style={{ color: 'var(--accent-bright)', paddingInline: '6px' }}>{service.shortTitle}</span>
        </nav>

        {/* Service Hero */}
        <header style={{ display: 'grid', gap: '20px', maxWidth: '880px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <ServiceIcon name={service.iconName} size={28} />
            <span className="eyebrow">
              <ScrambleText text={`${service.categoryLabel.toUpperCase()} · ${service.heroMetric.toUpperCase()}`} />
            </span>
          </div>

          <SplitLineReveal
            lines={[service.title]}
            className="display"
            style={{ fontSize: 'clamp(32px, 4.4vw, 56px)' }}
          />

          {/* Front-loaded 40-60 word citable GEO answer block */}
          <TiltGlassCard style={{ padding: '20px 24px', borderRadius: 'var(--radius-m)', borderColor: 'var(--accent-border)' }}>
            <p style={{ fontSize: '16px', color: 'var(--text-main)' }}>
              {service.citableSummary}
            </p>
          </TiltGlassCard>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
            <MagneticAction to={`/contact?service=${encodeURIComponent(service.title)}`} variant="primary">
              Start {service.shortTitle} Project <ArrowUpRight size={16} />
            </MagneticAction>
            <MagneticAction href={SITE.whatsappHref} variant="glass">
              WhatsApp {SITE.phoneRaw}
            </MagneticAction>
            <MagneticAction href={SITE.phoneHref} variant="glass">
              Call {SITE.phoneDisplay}
            </MagneticAction>
          </div>
        </header>

        {/* Deliverables + Stack (3D Tilt Spotlight Cards) */}
        <section className="js-reveal-band" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))', gap: '24px' }}>
          <TiltGlassCard className="js-reveal-item" style={{ padding: '28px', borderRadius: 'var(--radius-m)' }}>
            <div style={{ display: 'grid', gap: '16px', alignContent: 'start' }}>
              <h2 style={{ fontSize: '22px', fontWeight: 700 }}>What You Get (Deliverables)</h2>
              <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gap: '12px' }}>
                {service.deliverables.map((d) => (
                  <li key={d} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', fontSize: '14.5px', color: 'var(--text-main)' }}>
                    <CheckCircle2 size={17} color="#ff7a00" style={{ flexShrink: 0, marginTop: '3px' }} />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>
          </TiltGlassCard>

          <TiltGlassCard className="js-reveal-item" style={{ padding: '28px', borderRadius: 'var(--radius-m)' }}>
            <div style={{ display: 'grid', gap: '20px', alignContent: 'start' }}>
              <div>
                <h2 style={{ fontSize: '22px', fontWeight: 700, marginBottom: '12px' }}>Tools &amp; Technology Stack</h2>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {service.stack.map((tech) => (
                    <span
                      key={tech}
                      style={{
                        padding: '7px 14px',
                        borderRadius: '999px',
                        background: 'rgba(255,122,0,0.1)',
                        border: '1px solid var(--accent-border)',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '12px',
                        color: 'var(--accent-bright)',
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h3 style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--text-dim)', textTransform: 'uppercase', marginBottom: '6px' }}>
                  External Authoritative References
                </h3>
                <div style={{ display: 'grid' }}>
                  {service.externalAuthority.map((ext) => (
                    <a
                      key={ext.url}
                      href={ext.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="fdm-row-link"
                      style={{ fontSize: '14px', justifyContent: 'flex-start' }}
                    >
                      <ExternalLink size={14} color="#ff7a00" /> {ext.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </TiltGlassCard>
        </section>

        {/* 4-Step Execution With Scrubbed Snake Path & Comet Dot */}
        <section className="js-reveal-band js-snake-band" style={{ display: 'grid', gap: '16px' }}>
          <div className="js-reveal-item">
            <span className="eyebrow"><ScrambleText text="EXECUTION ROADMAP" /></span>
            <h2 className="display" style={{ fontSize: 'clamp(26px, 3.2vw, 38px)', marginTop: '10px' }}>
              How FDM Executes {service.shortTitle}
            </h2>
          </div>

          <ExecutionSnakeSvg />

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))', gap: '16px' }}>
            {service.process.map((step, i) => (
              <TiltGlassCard key={step.title} className="js-reveal-item" style={{ padding: '24px', borderRadius: 'var(--radius-m)' }}>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--accent-bright)', marginBottom: '8px' }}>
                  PHASE 0{i + 1}
                </div>
                <h3 style={{ fontSize: '17px', fontWeight: 700, marginBottom: '6px' }}>{step.title}</h3>
                <p style={{ fontSize: '13.5px', color: 'var(--text-muted)' }}>{step.detail}</p>
              </TiltGlassCard>
            ))}
          </div>
        </section>

        {/* Interactive Animated FAQ Accordions */}
        <section className="js-reveal-band" style={{ display: 'grid', gap: '16px' }}>
          <h2 className="display js-reveal-item" style={{ fontSize: 'clamp(26px, 3.2vw, 38px)' }}>
            Frequently Asked Questions
          </h2>
          <div style={{ display: 'grid', gap: '12px' }}>
            {service.faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.q}
                  className="glass-panel spotlight-panel js-reveal-item fdm-faq-item"
                  data-open={isOpen ? 'true' : 'false'}
                  style={{ borderRadius: 'var(--radius-m)', borderColor: isOpen ? 'var(--accent-border)' : 'var(--border-subtle)' }}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="fdm-faq-trigger"
                  >
                    <span style={{ fontSize: '17px', fontWeight: 700, color: 'var(--text-pure)' }}>{faq.q}</span>
                    <ChevronDown size={18} className="fdm-faq-chevron" />
                  </button>
                  <div className="fdm-faq-panel">
                    <div>
                      <p style={{ padding: '0 22px 20px', fontSize: '14.5px', color: 'var(--text-muted)' }}>
                        {faq.a}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Contextual Internal Linking to Related IT & Marketing Services (3D Tilt Cards) */}
        <section className="js-reveal-band" style={{ display: 'grid', gap: '20px' }}>
          <div className="js-reveal-item" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
            <h2 className="display" style={{ fontSize: 'clamp(24px, 3vw, 34px)' }}>Pair With Related FDM Services</h2>
            <Link to="/services" style={{ display: 'inline-flex', alignItems: 'center', minHeight: '44px', gap: '6px', color: 'var(--accent-bright)', textDecoration: 'none', fontWeight: 700 }}>
              View All 16 Services <ArrowRight size={15} />
            </Link>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))', gap: '16px' }}>
            {related.map((rel) => (
              <TiltServiceCard key={rel.slug} to={`/services/${rel.slug}`} className="js-reveal-item">
                <div style={{ position: 'relative', zIndex: 1, display: 'grid', gap: '10px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <ServiceIcon name={rel.iconName} size={20} />
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--accent-bright)' }}>
                      {rel.categoryLabel}
                    </span>
                  </div>
                  <h3 style={{ fontSize: '17px', fontWeight: 700, color: 'var(--text-pure)' }}>{rel.shortTitle}</h3>
                  <p style={{ fontSize: '13px', color: 'var(--text-muted)' }}>{rel.tagline}</p>
                </div>
                <div style={{ position: 'relative', zIndex: 1, display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '16px', paddingTop: '12px', borderTop: '1px solid var(--border-subtle)' }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11.5px', color: 'var(--accent-bright)' }}>
                    Explore Service
                  </span>
                  <ArrowUpRight size={15} className="service-card__arrow" />
                </div>
              </TiltServiceCard>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
