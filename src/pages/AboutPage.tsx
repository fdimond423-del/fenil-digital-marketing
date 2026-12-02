import { useRef } from 'react';
import { CheckCircle2, Mail, Phone, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SITE } from '../data/siteData';
import { IT_SERVICES, MARKETING_SERVICES } from '../data/servicesData';
import { useInnerPageMotion } from '../motion/useInnerPageMotion';
import { DualVelocityMarquee, MagneticAction, ScrambleText, SplitLineReveal, SpringCounter } from '../components/MotionPrimitives';
import { InnerHeroBackdrop, SolarOrbCrest, TiltGlassCard } from '../components/StudioMotionElements';
import { PageSeo } from '../components/PageSeo';

export function AboutPage() {
  const rootRef = useRef<HTMLDivElement>(null);
  useInnerPageMotion(rootRef);

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    mainEntity: {
      '@type': 'Person',
      name: SITE.founder.name,
      jobTitle: SITE.founder.role,
      description: SITE.founder.bio,
      image: `${SITE.domain}${SITE.founder.photo}`,
      email: SITE.email,
      telephone: SITE.phoneDisplay,
      worksFor: {
        '@type': 'Organization',
        name: SITE.brand,
        url: SITE.domain,
      },
    },
  };

  return (
    <div ref={rootRef} style={{ position: 'relative', overflowX: 'clip', paddingTop: 'calc(var(--nav-h) + 48px)', paddingBottom: '96px' }}>
      <InnerHeroBackdrop />

      <PageSeo
        title="About Us — Fenil Limbachiya (18yo Founder & CEO) | Fenil Digital Marketing"
        description="Meet Fenil Limbachiya, the 18-year-old Founder & CEO of Fenil Digital Marketing (FDM). Full-stack IT software skills paired with Technical SEO, GEO, and ROI marketing."
        path="/about"
        schema={schema}
      />

      <div className="container" style={{ position: 'relative', zIndex: 2, display: 'grid', gap: '72px' }}>
        {/* Hero */}
        <section
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 360px), 1fr))',
            gap: '48px',
            alignItems: 'center',
          }}
        >
          <div style={{ display: 'grid', gap: '20px', justifyItems: 'start' }}>
            <span className="eyebrow">
              <ScrambleText text="ABOUT FENIL DIGITAL MARKETING" />
            </span>
            <SplitLineReveal
              lines={['Built by an', '18-Year-Old', 'Full-Stack CEO.']}
              className="display"
              style={{ fontSize: 'clamp(34px, 4.6vw, 60px)' }}
            />
            <p style={{ color: 'var(--text-muted)', fontSize: '16.5px', maxWidth: '56ch' }}>
              {SITE.founder.bio}
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
              <MagneticAction to="/contact" variant="primary">
                Work Directly With Fenil <ArrowUpRight size={16} />
              </MagneticAction>
              <MagneticAction href={SITE.phoneHref} variant="glass">
                <Phone size={15} /> {SITE.phoneDisplay}
              </MagneticAction>
              <MagneticAction href={SITE.emailHref} variant="glass">
                <Mail size={15} /> {SITE.email}
              </MagneticAction>
            </div>
          </div>

          <div style={{ display: 'grid', placeItems: 'center' }}>
            <div
              className="glass-panel js-parallax-frame"
              style={{
                padding: '16px',
                borderColor: 'var(--accent-border)',
                boxShadow: 'var(--shadow-solar)',
                maxWidth: '430px',
                width: '100%',
              }}
            >
              <div style={{ overflow: 'hidden', borderRadius: '18px' }}>
                <img
                  src={SITE.founder.photo}
                  alt="Fenil Limbachiya, 18-year-old Founder & CEO of Fenil Digital Marketing"
                  style={{ width: '100%', aspectRatio: '4 / 5', objectFit: 'cover', willChange: 'transform' }}
                />
              </div>
              <div style={{ padding: '16px 8px 6px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px' }}>
                <div>
                  <div style={{ fontWeight: 800, fontSize: '18px' }}>{SITE.founder.name}</div>
                  <div style={{ fontSize: '13px', color: 'var(--accent-bright)' }}>
                    Founder &amp; CEO · Age {SITE.founder.age}
                  </div>
                </div>
                <SolarOrbCrest label="CEO" size={46} />
              </div>
            </div>
          </div>
        </section>

        {/* Animated Credentials Counter Strip */}
        <section className="js-reveal-band" style={{ borderTop: '1px solid var(--border-subtle)', borderBottom: '1px solid var(--border-subtle)', paddingBlock: '38px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 170px), 1fr))', gap: '24px' }}>
            {SITE.stats.map((s) => (
              <div key={s.label} className="js-reveal-item" style={{ display: 'grid', gap: '4px' }}>
                <div className="display" style={{ fontSize: 'clamp(30px, 4vw, 46px)', color: 'var(--accent-bright)' }}>
                  <SpringCounter to={s.value} suffix={s.suffix} decimals={s.decimals} />
                </div>
                <div style={{ fontSize: '13.5px', color: 'var(--text-muted)' }}>{s.label}</div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Full-Width Velocity Kinetic Stack Ribbon */}
      <div style={{ marginBlock: '64px' }}>
        <DualVelocityMarquee
          topItems={SITE.marqueeItems.slice(0, 5)}
          bottomItems={SITE.marqueeItems.slice(5)}
        />
      </div>

      <div className="container" style={{ position: 'relative', zIndex: 2, display: 'grid', gap: '72px' }}>
        {/* Complete IT + Marketing Skills Matrix (3D Tilt Spotlight Cards) */}
        <section className="js-reveal-band" style={{ display: 'grid', gap: '28px' }}>
          <div className="js-reveal-item">
            <span className="eyebrow"><ScrambleText text="FULL-SPECTRUM CAPABILITY" /></span>
            <h2 className="display" style={{ fontSize: 'clamp(28px, 3.6vw, 44px)', marginTop: '10px' }}>
              Every IT &amp; Digital Growth Skill Under One Roof
            </h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))', gap: '18px' }}>
            {SITE.founderSkills.map((grp) => (
              <TiltGlassCard key={grp.group} className="js-reveal-item" style={{ padding: '26px', borderRadius: 'var(--radius-m)' }}>
                <div style={{ display: 'grid', gap: '14px', alignContent: 'start' }}>
                  <h3 style={{ fontSize: '18px', fontWeight: 700, color: 'var(--accent-bright)' }}>{grp.group}</h3>
                  <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gap: '9px', fontSize: '14px' }}>
                    {grp.skills.map((sk) => (
                      <li key={sk} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <CheckCircle2 size={15} color="#ff7a00" style={{ flexShrink: 0 }} />
                        <span>{sk}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </TiltGlassCard>
            ))}
          </div>
        </section>

        {/* Internal Links to All 16 Service Pages */}
        <section className="js-reveal-band">
          <TiltGlassCard className="js-reveal-item" style={{ padding: '32px' }}>
            <div style={{ display: 'grid', gap: '24px' }}>
              <h2 className="display" style={{ fontSize: 'clamp(24px, 3vw, 34px)' }}>
                Explore All 16 Specialized Service Pages
              </h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: '24px' }}>
                <div>
                  <h3 style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--accent-bright)', marginBottom: '10px' }}>
                    IT ENGINEERING (8 PAGES)
                  </h3>
                  <div style={{ display: 'grid' }}>
                    {IT_SERVICES.map((s) => (
                      <Link key={s.slug} to={`/services/${s.slug}`} className="fdm-row-link" style={{ fontSize: '14px' }}>
                        <span>{s.title}</span>
                        <ArrowUpRight size={15} />
                      </Link>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--accent-bright)', marginBottom: '10px' }}>
                    DIGITAL MARKETING (8 PAGES)
                  </h3>
                  <div style={{ display: 'grid' }}>
                    {MARKETING_SERVICES.map((s) => (
                      <Link key={s.slug} to={`/services/${s.slug}`} className="fdm-row-link" style={{ fontSize: '14px' }}>
                        <span>{s.title}</span>
                        <ArrowUpRight size={15} />
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </TiltGlassCard>
        </section>
      </div>
    </div>
  );
}
