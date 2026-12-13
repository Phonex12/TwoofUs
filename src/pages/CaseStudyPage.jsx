import React, { useEffect, useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import { ArrowUpRight, CheckCircle2, Layers, Monitor, Smartphone } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { TransitionLink } from '../context/TransitionContext';
import { ProjectCard } from '../components/SelectedWorks';
import { DEFAULT_SITE_URL, usePageMeta } from '../utils/seo';

export default function CaseStudyPage() {
  const { slug } = useParams();
  const { openContact } = useSite();
  const [project, setProject] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const caseJsonLd = useMemo(() => {
    if (!project) return null;
    const origin = typeof window !== 'undefined' ? window.location.origin : DEFAULT_SITE_URL;
    return {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'CreativeWork',
          name: project.title,
          description: project.intro,
          url: `${origin}/work/${slug}`,
          image: project.cover_image?.startsWith('http') ? project.cover_image : `${origin}${project.cover_image}`,
          creator: {
            '@type': 'Organization',
            name: '2ofUs',
          },
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
            { '@type': 'ListItem', position: 2, name: 'Work', item: `${origin}/work` },
            { '@type': 'ListItem', position: 3, name: project.title, item: `${origin}/work/${slug}` },
          ],
        },
      ],
    };
  }, [project, slug]);

  usePageMeta({
    title: project ? `${project.title} — 2ofUs Case Study` : 'Case Study — 2ofUs Creative Digital Studio',
    description: project
      ? project.intro
      : 'Explore bespoke web design and branding case studies by 2ofUs Creative Digital Studio.',
    path: `/work/${slug}`,
    image: project?.cover_image || '/images/hero-collage.jpg',
    type: 'article',
    noindex: Boolean(error),
    jsonLd: caseJsonLd,
  });

  useEffect(() => {
    window.scrollTo(0, 0);
    setLoading(true);
    setError('');

    fetch(`/api/projects/${slug}`)
      .then((res) => {
        if (!res.ok) throw new Error('Case study not found');
        return res.json();
      })
      .then((data) => {
        setProject(data.project);
        setRelated(data.related || []);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) {
    return (
      <main style={{ minHeight: '90svh', display: 'grid', placeItems: 'center', background: 'var(--bg-jet)' }}>
        <div className="font-mono-tag" style={{ color: 'var(--chartreuse)' }}>
          Loading Case Study...
        </div>
      </main>
    );
  }

  if (error || !project) {
    return (
      <main style={{ minHeight: '85svh', display: 'grid', placeItems: 'center', padding: 40, textAlign: 'center' }}>
        <div>
          <h1 className="font-display" style={{ fontSize: '3.5rem', margin: '0 0 12px' }}>
            PROJECT NOT FOUND
          </h1>
          <TransitionLink to="/work" transitionColor="#D8FF00" className="cta-pill cta-pill--chartreuse">
            <span className="cta-pill__label">Back to All Work</span>
            <span className="cta-pill__badge">
              <ArrowUpRight size={15} />
            </span>
          </TransitionLink>
        </div>
      </main>
    );
  }

  const accent = project.accent_color || '#FF2E8B';

  return (
    <main style={{ background: 'var(--bg-jet)' }}>
      {/* Full-Bleed Project Hero */}
      <section
        style={{
          position: 'relative',
          minHeight: '78svh',
          background: project.hero_bg || '#0A0A0C',
          display: 'flex',
          alignItems: 'flex-end',
          paddingTop: 110,
          paddingBottom: 'clamp(36px, 5vw, 64px)',
          overflow: 'hidden',
        }}
      >
        <img
          src={project.cover_image}
          alt={project.title}
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            opacity: 0.55,
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(180deg, rgba(10,10,12,0.3) 0%, rgba(10,10,12,0.94) 100%)',
          }}
        />

        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 14 }}>
            <span
              className="font-mono-tag"
              style={{
                padding: '5px 12px',
                borderRadius: 999,
                background: project.work_type === 'client' ? 'var(--chartreuse)' : 'var(--pink)',
                color: project.work_type === 'client' ? '#0A0A0C' : '#fff',
                fontWeight: 700,
              }}
            >
              {project.work_type === 'client' ? 'COMPLETED CLIENT WORK' : 'SAMPLE CONCEPT CASE STUDY'}
            </span>
            <span
              className="font-mono-tag"
              style={{
                padding: '5px 12px',
                borderRadius: 999,
                background: 'rgba(255,255,255,0.12)',
                color: '#fff',
              }}
            >
              {project.category} · {project.year}
            </span>
          </div>

          <h1
            className="font-display"
            style={{
              fontSize: 'clamp(3.6rem, 9.5vw, 7.6rem)',
              margin: 0,
              color: '#F7F4EF',
            }}
          >
            {project.title}
          </h1>
        </div>
      </section>

      {/* Case Study Structured Content (Sections 1-6) */}
      <section style={{ padding: 'clamp(56px, 7vw, 96px) 0', background: 'var(--bg-cream)', color: 'var(--ink-dark)' }}>
        <div
          className="container"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
            gap: 'clamp(28px, 5vw, 56px)',
            alignItems: 'start',
          }}
        >
          {/* Left Sticky Meta + 6. Services Provided */}
          <div className="case-sticky-col">
            <div className="font-mono-tag" style={{ color: 'var(--pink)', marginBottom: 8 }}>
              Project Overview
            </div>
            <div style={{ fontWeight: 800, fontSize: '1.1rem', marginBottom: 6 }}>{project.category}</div>
            <div style={{ fontSize: '0.9rem', color: '#52525B', marginBottom: 22 }}>
              Year: {project.year} · Type:{' '}
              <strong>{project.work_type === 'client' ? 'Client Project' : 'Sample Concept'}</strong>
            </div>

            <div className="font-mono-tag" style={{ color: '#0A0A0C', marginBottom: 10 }}>
              6. Services Provided
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 24 }}>
              {(project.services_provided || []).map((srv) => (
                <span
                  key={srv}
                  style={{
                    padding: '6px 12px',
                    borderRadius: 999,
                    border: '1px solid #0A0A0C',
                    background: '#fff',
                    fontSize: '0.8rem',
                    fontWeight: 700,
                  }}
                >
                  {srv}
                </span>
              ))}
            </div>

            <button
              type="button"
              onClick={() =>
                openContact({
                  source: 'contact_form',
                  businessType: project.category,
                  services: project.services_provided || [],
                  goals: `Interested in a solution inspired by the ${project.title} case study.`,
                })
              }
              className="cta-pill"
              data-cursor="LET'S TALK"
            >
              <span className="cta-pill__label">Build Similar For My Business</span>
              <span className="cta-pill__badge">
                <ArrowUpRight size={15} />
              </span>
            </button>
          </div>

          {/* Right Narrative: 1. Introduction, 2. Challenge, 3. Objectives, 4. Creative Direction, 5. Process */}
          <div style={{ display: 'grid', gap: 30 }}>
            <div>
              <h2 className="font-display" style={caseHeadingStyle}>
                01. Business Introduction
              </h2>
              <p style={caseParaStyle}>{project.intro}</p>
            </div>

            <div>
              <h2 className="font-display" style={caseHeadingStyle}>
                02. Existing Challenge
              </h2>
              <p style={caseParaStyle}>{project.challenge}</p>
            </div>

            <div>
              <h2 className="font-display" style={caseHeadingStyle}>
                03. Project Objectives
              </h2>
              <div style={{ display: 'grid', gap: 10 }}>
                {(project.objectives || []).map((obj) => (
                  <div
                    key={obj}
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: 10,
                      padding: '12px 16px',
                      borderRadius: 14,
                      background: '#FFFFFF',
                      border: '1px solid rgba(10,10,12,0.1)',
                      fontWeight: 600,
                    }}
                  >
                    <CheckCircle2 size={18} color="#FF2E8B" style={{ flexShrink: 0, marginTop: 2 }} />
                    <span>{obj}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="font-display" style={caseHeadingStyle}>
                04. Creative Direction
              </h2>
              <p style={caseParaStyle}>{project.creative_direction}</p>
            </div>

            <div>
              <h2 className="font-display" style={caseHeadingStyle}>
                05. Design Process
              </h2>
              <div
                style={{
                  padding: '16px 20px',
                  borderRadius: 16,
                  background: '#0A0A0C',
                  color: '#D8FF00',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.88rem',
                  lineHeight: 1.6,
                }}
              >
                <Layers size={16} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 8 }} />
                {project.design_process}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Final Website Showcase & 8. Mobile Preview */}
      <section style={{ padding: 'clamp(56px, 7vw, 96px) 0', background: 'var(--bg-jet)' }}>
        <div className="container">
          <div style={{ marginBottom: 28 }}>
            <div className="font-mono-tag" style={{ color: 'var(--chartreuse)', marginBottom: 8 }}>
              Interactive Device Showcases
            </div>
            <h2 className="font-display" style={{ fontSize: 'clamp(2.2rem, 4.5vw, 3.8rem)', margin: 0 }}>
              7 &amp; 8. DESKTOP &amp; MOBILE EXPERIENCE
            </h2>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
              gap: 28,
              alignItems: 'center',
            }}
          >
            {/* Desktop Frame */}
            <div
              style={{
                borderRadius: 24,
                border: '1.5px solid rgba(255,255,255,0.16)',
                background: '#141418',
                overflow: 'hidden',
              }}
            >
              <div style={{ padding: '10px 16px', background: '#1D1D24', display: 'flex', alignItems: 'center', gap: 8 }}>
                <Monitor size={14} color="#D8FF00" />
                <span className="font-mono-tag" style={{ fontSize: '0.72rem', color: '#A1A1B0' }}>
                  7. Final Website Showcase (Desktop)
                </span>
              </div>
              <div style={{ padding: 24 }}>
                <div className="font-mono-tag" style={{ color: accent, marginBottom: 6 }}>
                  {project.desktop_preview_data?.brand || project.title}
                </div>
                <h3 className="font-display" style={{ fontSize: '2.2rem', margin: '0 0 12px' }}>
                  {project.desktop_preview_data?.headline || project.intro}
                </h3>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 18 }}>
                  {(project.desktop_preview_data?.highlights || []).map((h) => (
                    <span
                      key={h}
                      style={{
                        padding: '5px 11px',
                        borderRadius: 999,
                        background: '#0A0A0C',
                        border: '1px solid rgba(255,255,255,0.12)',
                        fontSize: '0.78rem',
                        fontWeight: 600,
                      }}
                    >
                      {h}
                    </span>
                  ))}
                </div>
                <div style={{ borderRadius: 16, overflow: 'hidden', aspectRatio: '16 / 9' }}>
                  <img
                    src={project.cover_image}
                    alt={`${project.title} desktop view`}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                </div>
              </div>
            </div>

            {/* Mobile Frame */}
            <div
              style={{
                maxWidth: 340,
                width: '100%',
                margin: '0 auto',
                borderRadius: 34,
                border: '4px solid #2A2A34',
                background: '#0A0A0C',
                overflow: 'hidden',
                boxShadow: '0 24px 60px rgba(0,0,0,0.55)',
              }}
            >
              <div style={{ padding: '12px 16px', background: '#141418', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span className="font-mono-tag" style={{ fontSize: '0.68rem', color: 'var(--chartreuse)' }}>
                  <Smartphone size={12} style={{ display: 'inline', verticalAlign: 'middle' }} /> 8. Mobile Preview
                </span>
                <span style={{ width: 38, height: 6, borderRadius: 999, background: '#2A2A34' }} />
              </div>
              <div style={{ padding: 18 }}>
                <div style={{ borderRadius: 16, overflow: 'hidden', aspectRatio: '4 / 3', marginBottom: 14 }}>
                  <img
                    src={project.hover_image || project.cover_image}
                    alt={`${project.title} mobile view`}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                </div>
                <div style={{ fontWeight: 800, fontSize: '1.05rem', marginBottom: 8 }}>
                  {project.mobile_preview_data?.featuredItem || project.title}
                </div>
                <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                  {(project.mobile_preview_data?.quickActions || ['Menu', 'WhatsApp', 'Maps']).map((act) => (
                    <span
                      key={act}
                      style={{
                        padding: '6px 11px',
                        borderRadius: 999,
                        background: accent,
                        color: '#0A0A0C',
                        fontWeight: 800,
                        fontSize: '0.74rem',
                      }}
                    >
                      {act}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. Final Project Gallery */}
      <section style={{ padding: '0 0 clamp(56px, 7vw, 96px)', background: 'var(--bg-jet)' }}>
        <div className="container">
          <div className="font-mono-tag" style={{ color: 'var(--pink)', marginBottom: 14 }}>
            9. Final Project Gallery
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))', gap: 18 }}>
            {(project.gallery_images || []).map((imgUrl, i) => (
              <div
                key={`${imgUrl}-${i}`}
                style={{
                  borderRadius: 22,
                  overflow: 'hidden',
                  aspectRatio: '16 / 10',
                  border: '1px solid var(--border-dark)',
                }}
              >
                <img
                  src={imgUrl}
                  alt={`${project.title} gallery ${i + 1}`}
                  loading="lazy"
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Related Projects */}
      {related.length > 0 && (
        <section
          style={{
            padding: 'clamp(56px, 7vw, 96px) 0',
            background: 'var(--bg-jet-elevated)',
            borderTop: '1px solid var(--border-dark)',
          }}
        >
          <div className="container">
            <div className="font-mono-tag" style={{ color: 'var(--chartreuse)', marginBottom: 8 }}>
              10. Keep Exploring
            </div>
            <h2 className="font-display" style={{ fontSize: 'clamp(2.4rem, 5vw, 4rem)', margin: '0 0 32px' }}>
              MORE WORKS
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: 28 }}>
              {related.map((rel, idx) => (
                <ProjectCard key={rel.slug} project={rel} index={idx} />
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}

const caseHeadingStyle = {
  fontSize: 'clamp(1.8rem, 3vw, 2.4rem)',
  color: '#FF2E8B',
  margin: '0 0 8px',
};

const caseParaStyle = {
  margin: 0,
  fontSize: '1.02rem',
  lineHeight: 1.65,
  color: '#27272A',
};
