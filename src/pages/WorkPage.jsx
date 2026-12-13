import React, { useEffect, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { ProjectCard } from '../components/SelectedWorks';

export default function WorkPage() {
  const { projects, openContact } = useSite();
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    document.title = 'Work — 2ofUs Creative Digital Studio';
    window.scrollTo(0, 0);
  }, []);

  const categories = ['All', ...Array.from(new Set(projects.map((p) => p.category)))];
  const visibleProjects = filter === 'All' ? projects : projects.filter((p) => p.category === filter);

  return (
    <main
      className="bg-grain"
      style={{
        paddingTop: 'clamp(112px, 14vw, 156px)',
        paddingBottom: 'clamp(72px, 9vw, 120px)',
        background: 'transparent',
        position: 'relative',
        zIndex: 2,
        minHeight: '100svh',
      }}
    >
      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        {/* Hero Header (two26.studio /work inspired) */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
            gap: 28,
            alignItems: 'end',
            marginBottom: 42,
          }}
        >
          <div style={{ position: 'relative' }}>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 14 }}>
              <span className="tilted-pill tilted-pill--chartreuse" style={{ transform: 'rotate(-4deg)' }}>
                Sample Concepts &amp; Studio Work
              </span>
              <span className="tilted-pill tilted-pill--pink" style={{ transform: 'rotate(2.5deg)' }}>
                Built to Convert
              </span>
            </div>
            <h1 className="font-display" style={{ fontSize: 'clamp(3.1rem, 7vw, 6.2rem)', margin: 0 }}>
              A FEW PROJECTS <span style={{ color: 'var(--pink)' }}>TO BRAG ABOUT</span>
            </h1>
          </div>

          <div>
            <p style={{ color: 'var(--ink-muted)', fontSize: '1.02rem', margin: '0 0 18px', lineHeight: 1.6 }}>
              Every case study breaks down the business context, digital challenge, creative direction, and desktop + mobile execution. Sample demonstration concepts are explicitly badged.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  style={{
                    padding: '8px 15px',
                    borderRadius: 999,
                    border: filter === cat ? '1.5px solid var(--chartreuse)' : '1px solid var(--border-dark)',
                    background: filter === cat ? 'var(--chartreuse)' : '#141418',
                    color: filter === cat ? '#0A0A0C' : '#F7F4EF',
                    fontWeight: 700,
                    fontSize: '0.84rem',
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Portfolio Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 290px), 1fr))',
            gap: 'clamp(24px, 3vw, 38px)',
          }}
        >
          {visibleProjects.map((project, idx) => (
            <ProjectCard key={project.slug} project={project} index={idx} />
          ))}
        </div>

        <div style={{ marginTop: 64, textAlign: 'center' }}>
          <button
            type="button"
            onClick={() => openContact({ source: 'contact_form' })}
            className="cta-pill cta-pill--chartreuse"
            data-cursor="LET'S TALK"
          >
            <span className="cta-pill__label">Create Your Case Study With Us</span>
            <span className="cta-pill__badge">
              <ArrowUpRight size={15} />
            </span>
          </button>
        </div>
      </div>
    </main>
  );
}
