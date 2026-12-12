import React, { useCallback, useEffect, useState } from 'react';
import {
  Check,
  Image as ImageIcon,
  Lock,
  LogOut,
  Plus,
  Search,
  Trash2,
  Upload,
} from 'lucide-react';
import { useSite } from '../context/SiteContext';

const STATUS_OPTS = ['new', 'contacted', 'qualified', 'proposal_sent', 'won', 'archived'];

export default function AdminPage() {
  const { settings, projects, services, packages, faqs, testimonials, refreshContent } = useSite();
  const [user, setUser] = useState(null);
  const [checkingAuth, setCheckingAuth] = useState(true);

  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  const [tab, setTab] = useState('overview');
  const [overview, setOverview] = useState(null);
  const [enquiries, setEnquiries] = useState([]);
  const [filterCat, setFilterCat] = useState('all');
  const [filterService, setFilterService] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [searchQ, setSearchQ] = useState('');
  const [toast, setToast] = useState('');

  // Settings local draft
  const [settingsDraft, setSettingsDraft] = useState({});
  // New FAQ draft
  const [newFaq, setNewFaq] = useState({ question: '', answer: '' });
  // New Project draft
  const [newProj, setNewProj] = useState({
    title: '',
    slug: '',
    category: 'Restaurants & Cafés',
    year: '2026',
    work_type: 'sample',
    cover_image: '/images/project-restaurant.jpg',
    hover_image: '/images/project-restaurant-hover.jpg',
    intro: '',
    challenge: '',
    creative_direction: '',
    design_process: '',
    services_provided: 'Brand Identity, Custom Website',
  });
  // New Testimonial draft
  const [newTest, setNewTest] = useState({
    headline: '',
    quote: '',
    author_name: '',
    author_role: '',
    business_category: 'Restaurants & Cafés',
    project_name: '',
    is_sample: false,
  });

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2800);
  };

  useEffect(() => {
    document.title = 'Admin Dashboard — 2ofUs Studio';
    fetch('/api/admin/me', { credentials: 'include' })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.user) setUser(data.user);
      })
      .finally(() => setCheckingAuth(false));
  }, []);

  useEffect(() => {
    setSettingsDraft(settings || {});
  }, [settings]);

  const loadAdminData = useCallback(async () => {
    if (!user) return;
    const [ovRes, enqRes] = await Promise.all([
      fetch('/api/admin/overview', { credentials: 'include' }),
      fetch(
        `/api/admin/enquiries?status=${encodeURIComponent(filterStatus)}&businessType=${encodeURIComponent(
          filterCat
        )}&service=${encodeURIComponent(filterService)}&q=${encodeURIComponent(searchQ)}`,
        { credentials: 'include' }
      ),
    ]);
    if (ovRes.ok) setOverview(await ovRes.json());
    if (enqRes.ok) {
      const d = await enqRes.json();
      setEnquiries(d.enquiries || []);
    }
  }, [user, filterStatus, filterCat, filterService, searchQ]);

  useEffect(() => {
    loadAdminData();
  }, [loadAdminData]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginError('');
    const res = await fetch('/api/admin/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ email: loginEmail, password: loginPassword }),
    });
    const data = await res.json();
    if (!res.ok) {
      setLoginError(data.error || 'Login failed.');
      return;
    }
    setUser(data.user);
  };

  const handleLogout = async () => {
    await fetch('/api/admin/logout', { method: 'POST', credentials: 'include' });
    setUser(null);
  };

  const updateEnquiry = async (id, patch) => {
    const res = await fetch(`/api/admin/enquiries/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify(patch),
    });
    if (res.ok) {
      showToast('Enquiry updated');
      loadAdminData();
    }
  };

  const deleteEnquiry = async (id) => {
    const res = await fetch(`/api/admin/enquiries/${id}`, {
      method: 'DELETE',
      credentials: 'include',
    });
    if (res.ok) {
      showToast('Enquiry deleted');
      loadAdminData();
    }
  };

  const handleImageUpload = async (file, field) => {
    if (!file) return;
    const fd = new FormData();
    fd.append('image', file);
    const res = await fetch('/api/admin/upload', {
      method: 'POST',
      credentials: 'include',
      body: fd,
    });
    const data = await res.json();
    if (res.ok && data.url) {
      setNewProj((p) => ({ ...p, [field]: data.url }));
      showToast('Image uploaded!');
    } else {
      showToast(data.error || 'Upload failed');
    }
  };

  const createProject = async (e) => {
    e.preventDefault();
    const res = await fetch('/api/admin/projects', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({
        ...newProj,
        services_provided: newProj.services_provided.split(',').map((s) => s.trim()).filter(Boolean),
        objectives: ['Elevate digital clarity', 'Improve WhatsApp & Google discovery'],
        gallery_images: [newProj.cover_image, newProj.hover_image],
      }),
    });
    const data = await res.json();
    if (res.ok) {
      showToast('Project created!');
      setNewProj({ ...newProj, title: '', slug: '', intro: '', challenge: '' });
      refreshContent();
      loadAdminData();
    } else {
      showToast(data.error || 'Could not save project');
    }
  };

  const deleteProject = async (id) => {
    await fetch(`/api/admin/projects/${id}`, { method: 'DELETE', credentials: 'include' });
    showToast('Project removed');
    refreshContent();
    loadAdminData();
  };

  const updatePackage = async (pkg) => {
    const res = await fetch(`/api/admin/packages/${pkg.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify(pkg),
    });
    if (res.ok) {
      showToast(`Saved ${pkg.name} package`);
      refreshContent();
    }
  };

  const createFaq = async (e) => {
    e.preventDefault();
    const res = await fetch('/api/admin/faqs', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify(newFaq),
    });
    if (res.ok) {
      setNewFaq({ question: '', answer: '' });
      showToast('FAQ added');
      refreshContent();
    }
  };

  const deleteFaq = async (id) => {
    await fetch(`/api/admin/faqs/${id}`, { method: 'DELETE', credentials: 'include' });
    showToast('FAQ deleted');
    refreshContent();
  };

  const createTestimonial = async (e) => {
    e.preventDefault();
    const res = await fetch('/api/admin/testimonials', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify(newTest),
    });
    if (res.ok) {
      setNewTest({
        headline: '',
        quote: '',
        author_name: '',
        author_role: '',
        business_category: 'Restaurants & Cafés',
        project_name: '',
        is_sample: false,
      });
      showToast('Testimonial added');
      refreshContent();
    }
  };

  const deleteTestimonial = async (id) => {
    await fetch(`/api/admin/testimonials/${id}`, { method: 'DELETE', credentials: 'include' });
    showToast('Testimonial deleted');
    refreshContent();
  };

  const saveSettings = async (e) => {
    e.preventDefault();
    const res = await fetch('/api/admin/settings', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify(settingsDraft),
    });
    if (res.ok) {
      showToast('Site settings saved');
      refreshContent();
    }
  };

  if (checkingAuth) {
    return (
      <main style={{ minHeight: '90svh', display: 'grid', placeItems: 'center', background: 'var(--bg-jet)' }}>
        <div className="font-mono-tag" style={{ color: 'var(--chartreuse)' }}>
          Verifying Session...
        </div>
      </main>
    );
  }

  if (!user) {
    return (
      <main
        style={{
          minHeight: '100svh',
          display: 'grid',
          placeItems: 'center',
          padding: 20,
          background: 'var(--bg-jet)',
        }}
      >
        <form
          onSubmit={handleLogin}
          style={{
            width: '100%',
            maxWidth: 420,
            background: '#141418',
            borderRadius: 24,
            padding: 32,
            border: '1.5px solid var(--pink)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
            <Lock size={18} color="#D8FF00" />
            <span className="font-mono-tag" style={{ color: 'var(--chartreuse)' }}>
              2ofUs Private Admin
            </span>
          </div>
          <h1 className="font-display" style={{ fontSize: '2.5rem', margin: '0 0 18px' }}>
            STUDIO SIGN IN
          </h1>

          <div style={{ display: 'grid', gap: 12 }}>
            <input
              type="email"
              placeholder="Admin Email"
              value={loginEmail}
              onChange={(e) => setLoginEmail(e.target.value)}
              style={adminInput}
              required
            />
            <input
              type="password"
              placeholder="Password"
              value={loginPassword}
              onChange={(e) => setLoginPassword(e.target.value)}
              style={adminInput}
              required
            />
          </div>

          {loginError && (
            <div style={{ color: '#ff8ec0', fontSize: '0.84rem', marginTop: 10 }}>{loginError}</div>
          )}

          <button
            type="submit"
            style={{
              width: '100%',
              marginTop: 18,
              padding: '12px 18px',
              borderRadius: 999,
              border: 'none',
              background: 'var(--chartreuse)',
              color: '#0A0A0C',
              fontWeight: 800,
              fontSize: '0.96rem',
            }}
          >
            Sign In to Dashboard
          </button>
        </form>
      </main>
    );
  }

  return (
    <main style={{ minHeight: '100svh', background: 'var(--bg-jet)', paddingTop: 96, paddingBottom: 80 }}>
      <div className="container">
        {/* Top Bar */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 14,
            marginBottom: 24,
          }}
        >
          <div>
            <div className="font-mono-tag" style={{ color: 'var(--chartreuse)' }}>
              Private Studio CMS &amp; CRM
            </div>
            <h1 className="font-display" style={{ fontSize: '2.8rem', margin: 0 }}>
              2ofUs ADMIN
            </h1>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            {toast && (
              <span
                style={{
                  padding: '6px 12px',
                  borderRadius: 999,
                  background: 'rgba(216,255,0,0.18)',
                  color: 'var(--chartreuse)',
                  fontSize: '0.82rem',
                  fontWeight: 700,
                }}
              >
                <Check size={13} style={{ display: 'inline', verticalAlign: 'middle' }} /> {toast}
              </span>
            )}
            <button
              type="button"
              onClick={handleLogout}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                padding: '8px 14px',
                borderRadius: 999,
                border: '1px solid var(--border-dark)',
                background: '#141418',
                color: '#fff',
                fontWeight: 700,
                fontSize: '0.84rem',
              }}
            >
              <LogOut size={14} /> Logout
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 26 }}>
          {[
            { id: 'overview', label: 'Overview' },
            { id: 'enquiries', label: `Enquiries (${enquiries.length})` },
            { id: 'projects', label: `Projects (${projects.length})` },
            { id: 'packages', label: 'Pricing Packages' },
            { id: 'faqs', label: 'FAQs & Services' },
            { id: 'testimonials', label: 'Testimonials' },
            { id: 'settings', label: 'Site & Homepage' },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              style={{
                padding: '9px 16px',
                borderRadius: 999,
                border: tab === item.id ? '1.5px solid var(--chartreuse)' : '1px solid var(--border-dark)',
                background: tab === item.id ? 'var(--chartreuse)' : '#141418',
                color: tab === item.id ? '#0A0A0C' : '#F7F4EF',
                fontWeight: 700,
                fontSize: '0.84rem',
              }}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* 1. OVERVIEW */}
        {tab === 'overview' && overview && (
          <div style={{ display: 'grid', gap: 24 }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16 }}>
              {[
                { label: 'Total Enquiries', val: overview.totalEnquiries, color: '#FF2E8B' },
                { label: 'New Enquiries', val: overview.newEnquiries, color: '#D8FF00' },
                { label: 'Portfolio Projects', val: overview.totalProjects, color: '#F7F4EF' },
                { label: 'Active Packages', val: overview.activePackages, color: '#D8FF00' },
              ].map((stat) => (
                <div key={stat.label} style={cardBox}>
                  <div className="font-mono-tag" style={{ color: 'var(--ink-muted)' }}>
                    {stat.label}
                  </div>
                  <div className="font-display" style={{ fontSize: '3.4rem', color: stat.color, marginTop: 6 }}>
                    {stat.val}
                  </div>
                </div>
              ))}
            </div>

            <div style={cardBox}>
              <h2 style={{ margin: '0 0 14px', fontSize: '1.15rem' }}>Recent Studio Activity</h2>
              <div style={{ display: 'grid', gap: 8 }}>
                {(overview.recentActivity || []).map((act) => (
                  <div
                    key={act.id}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      gap: 12,
                      padding: '10px 14px',
                      borderRadius: 12,
                      background: '#0A0A0C',
                      fontSize: '0.86rem',
                    }}
                  >
                    <span>
                      <strong style={{ color: 'var(--pink)' }}>{act.action}:</strong> {act.details}
                    </span>
                    <span className="font-mono-tag" style={{ color: 'var(--ink-muted)', fontSize: '0.7rem' }}>
                      {act.created_at}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* 2. ENQUIRY MANAGEMENT */}
        {tab === 'enquiries' && (
          <div style={{ display: 'grid', gap: 18 }}>
            <div style={{ ...cardBox, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 10 }}>
              <div style={{ position: 'relative' }}>
                <Search size={15} style={{ position: 'absolute', left: 12, top: 13, color: 'var(--ink-muted)' }} />
                <input
                  type="text"
                  placeholder="Search name, business, email..."
                  value={searchQ}
                  onChange={(e) => setSearchQ(e.target.value)}
                  style={{ ...adminInput, paddingLeft: 34 }}
                />
              </div>
              <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)} style={adminInput}>
                <option value="all">All Statuses</option>
                {STATUS_OPTS.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
              <select value={filterCat} onChange={(e) => setFilterCat(e.target.value)} style={adminInput}>
                <option value="all">All Categories</option>
                <option value="Restaurants & Cafés">Restaurants &amp; Cafés</option>
                <option value="Beauty & Hair Salons">Beauty &amp; Hair Salons</option>
                <option value="Shops & Retail">Shops &amp; Retail</option>
                <option value="Clothing & Fashion">Clothing &amp; Fashion</option>
                <option value="Other Local Business">Other Local Business</option>
              </select>
              <input
                type="text"
                placeholder="Filter by service keyword..."
                value={filterService === 'all' ? '' : filterService}
                onChange={(e) => setFilterService(e.target.value || 'all')}
                style={adminInput}
              />
            </div>

            {enquiries.length === 0 ? (
              <div style={cardBox}>No enquiries match your current filters.</div>
            ) : (
              enquiries.map((enq) => (
                <EnquiryRow
                  key={enq.id}
                  enq={enq}
                  onSave={(patch) => updateEnquiry(enq.id, patch)}
                  onDelete={() => deleteEnquiry(enq.id)}
                />
              ))
            )}
          </div>
        )}

        {/* 3. PROJECTS CMS */}
        {tab === 'projects' && (
          <div style={{ display: 'grid', gap: 24 }}>
            <form onSubmit={createProject} style={{ ...cardBox, display: 'grid', gap: 12 }}>
              <h2 style={{ margin: 0, fontSize: '1.2rem', color: 'var(--chartreuse)' }}>
                <Plus size={16} style={{ display: 'inline', verticalAlign: 'middle' }} /> Add Portfolio Project
              </h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: 10 }}>
                <input
                  placeholder="Project Title *"
                  value={newProj.title}
                  onChange={(e) =>
                    setNewProj({
                      ...newProj,
                      title: e.target.value,
                      slug: e.target.value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''),
                    })
                  }
                  style={adminInput}
                  required
                />
                <input
                  placeholder="URL Slug *"
                  value={newProj.slug}
                  onChange={(e) => setNewProj({ ...newProj, slug: e.target.value })}
                  style={adminInput}
                  required
                />
                <select
                  value={newProj.category}
                  onChange={(e) => setNewProj({ ...newProj, category: e.target.value })}
                  style={adminInput}
                >
                  <option>Restaurants &amp; Cafés</option>
                  <option>Beauty &amp; Hair Salons</option>
                  <option>Shops &amp; Retail</option>
                  <option>Clothing &amp; Fashion</option>
                </select>
                <select
                  value={newProj.work_type}
                  onChange={(e) => setNewProj({ ...newProj, work_type: e.target.value })}
                  style={adminInput}
                >
                  <option value="sample">Sample Concept</option>
                  <option value="client">Completed Client Work</option>
                </select>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 10 }}>
                <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                  <input
                    placeholder="Cover Image URL"
                    value={newProj.cover_image}
                    onChange={(e) => setNewProj({ ...newProj, cover_image: e.target.value })}
                    style={adminInput}
                  />
                  <label style={uploadBtn}>
                    <Upload size={14} /> Upload
                    <input
                      type="file"
                      accept="image/*"
                      hidden
                      onChange={(e) => handleImageUpload(e.target.files?.[0], 'cover_image')}
                    />
                  </label>
                </div>
                <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                  <input
                    placeholder="Hover Image URL"
                    value={newProj.hover_image}
                    onChange={(e) => setNewProj({ ...newProj, hover_image: e.target.value })}
                    style={adminInput}
                  />
                  <label style={uploadBtn}>
                    <ImageIcon size={14} /> Upload
                    <input
                      type="file"
                      accept="image/*"
                      hidden
                      onChange={(e) => handleImageUpload(e.target.files?.[0], 'hover_image')}
                    />
                  </label>
                </div>
              </div>

              <textarea
                rows={2}
                placeholder="Business Introduction..."
                value={newProj.intro}
                onChange={(e) => setNewProj({ ...newProj, intro: e.target.value })}
                style={adminInput}
              />
              <textarea
                rows={2}
                placeholder="Existing Challenge..."
                value={newProj.challenge}
                onChange={(e) => setNewProj({ ...newProj, challenge: e.target.value })}
                style={adminInput}
              />
              <input
                placeholder="Services provided (comma-separated)"
                value={newProj.services_provided}
                onChange={(e) => setNewProj({ ...newProj, services_provided: e.target.value })}
                style={adminInput}
              />

              <button type="submit" style={saveBtn}>
                Create Project
              </button>
            </form>

            <div style={{ display: 'grid', gap: 12 }}>
              {projects.map((p) => (
                <div
                  key={p.id}
                  style={{
                    ...cardBox,
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: 14,
                    flexWrap: 'wrap',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                    <img
                      src={p.cover_image}
                      alt={p.title}
                      style={{ width: 64, height: 48, borderRadius: 10, objectFit: 'cover' }}
                    />
                    <div>
                      <div style={{ fontWeight: 800 }}>
                        {p.title}{' '}
                        <span className="font-mono-tag" style={{ color: 'var(--pink)', fontSize: '0.68rem' }}>
                          ({p.work_type})
                        </span>
                      </div>
                      <div style={{ fontSize: '0.82rem', color: 'var(--ink-muted)' }}>
                        /work/{p.slug} · {p.category}
                      </div>
                    </div>
                  </div>
                  <button type="button" onClick={() => deleteProject(p.id)} style={dangerBtn}>
                    <Trash2 size={14} /> Remove
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 4. PRICING PACKAGES CMS */}
        {tab === 'packages' && (
          <div style={{ display: 'grid', gap: 20 }}>
            {packages.map((pkg) => (
              <PackageEditor key={pkg.id} pkg={pkg} onSave={updatePackage} />
            ))}
          </div>
        )}

        {/* 5. FAQs & SERVICES */}
        {tab === 'faqs' && (
          <div style={{ display: 'grid', gap: 24 }}>
            <form onSubmit={createFaq} style={{ ...cardBox, display: 'grid', gap: 10 }}>
              <h2 style={{ margin: 0, fontSize: '1.15rem', color: 'var(--chartreuse)' }}>Add FAQ</h2>
              <input
                placeholder="Question *"
                value={newFaq.question}
                onChange={(e) => setNewFaq({ ...newFaq, question: e.target.value })}
                style={adminInput}
                required
              />
              <textarea
                rows={3}
                placeholder="Answer *"
                value={newFaq.answer}
                onChange={(e) => setNewFaq({ ...newFaq, answer: e.target.value })}
                style={adminInput}
                required
              />
              <button type="submit" style={saveBtn}>
                Add FAQ
              </button>
            </form>

            <div style={{ display: 'grid', gap: 10 }}>
              {faqs.map((f) => (
                <div key={f.id} style={{ ...cardBox, display: 'flex', justifyContent: 'space-between', gap: 14 }}>
                  <div>
                    <div style={{ fontWeight: 800 }}>{f.question}</div>
                    <div style={{ fontSize: '0.86rem', color: 'var(--ink-muted)', marginTop: 4 }}>{f.answer}</div>
                  </div>
                  <button type="button" onClick={() => deleteFaq(f.id)} style={dangerBtn}>
                    <Trash2 size={14} />
                  </button>
                </div>
              ))}
            </div>

            <div style={cardBox}>
              <h2 style={{ margin: '0 0 12px', fontSize: '1.15rem' }}>Configured Services ({services.length})</h2>
              <div style={{ display: 'grid', gap: 10 }}>
                {services.map((s) => (
                  <div key={s.id} style={{ padding: 12, borderRadius: 12, background: '#0A0A0C' }}>
                    <strong>{s.title}</strong>
                    <div style={{ fontSize: '0.84rem', color: 'var(--ink-muted)' }}>{s.short_desc}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* 6. TESTIMONIALS */}
        {tab === 'testimonials' && (
          <div style={{ display: 'grid', gap: 20 }}>
            <form onSubmit={createTestimonial} style={{ ...cardBox, display: 'grid', gap: 10 }}>
              <h2 style={{ margin: 0, fontSize: '1.15rem', color: 'var(--chartreuse)' }}>Add Client Testimonial</h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: 10 }}>
                <input
                  placeholder="Headline *"
                  value={newTest.headline}
                  onChange={(e) => setNewTest({ ...newTest, headline: e.target.value })}
                  style={adminInput}
                  required
                />
                <input
                  placeholder="Client / Author Name *"
                  value={newTest.author_name}
                  onChange={(e) => setNewTest({ ...newTest, author_name: e.target.value })}
                  style={adminInput}
                  required
                />
                <input
                  placeholder="Role / Business Name *"
                  value={newTest.author_role}
                  onChange={(e) => setNewTest({ ...newTest, author_role: e.target.value })}
                  style={adminInput}
                  required
                />
                <input
                  placeholder="Project Name"
                  value={newTest.project_name}
                  onChange={(e) => setNewTest({ ...newTest, project_name: e.target.value })}
                  style={adminInput}
                />
              </div>
              <textarea
                rows={2}
                placeholder="Quote *"
                value={newTest.quote}
                onChange={(e) => setNewTest({ ...newTest, quote: e.target.value })}
                style={adminInput}
                required
              />
              <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.86rem' }}>
                <input
                  type="checkbox"
                  checked={newTest.is_sample}
                  onChange={(e) => setNewTest({ ...newTest, is_sample: e.target.checked })}
                />
                Mark as Sample Studio Illustration (uncheck for verified genuine client feedback)
              </label>
              <button type="submit" style={saveBtn}>
                Add Testimonial
              </button>
            </form>

            <div style={{ display: 'grid', gap: 10 }}>
              {testimonials.map((t) => (
                <div key={t.id} style={{ ...cardBox, display: 'flex', justifyContent: 'space-between', gap: 14 }}>
                  <div>
                    <div style={{ fontWeight: 800 }}>
                      {t.headline}{' '}
                      <span className="font-mono-tag" style={{ color: 'var(--pink)', fontSize: '0.68rem' }}>
                        {t.is_sample ? '(SAMPLE)' : '(VERIFIED)'}
                      </span>
                    </div>
                    <div style={{ fontSize: '0.85rem', color: 'var(--ink-muted)', marginTop: 4 }}>{t.quote}</div>
                  </div>
                  <button type="button" onClick={() => deleteTestimonial(t.id)} style={dangerBtn}>
                    <Trash2 size={14} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 7. SITE & HOMEPAGE SETTINGS */}
        {tab === 'settings' && (
          <form onSubmit={saveSettings} style={{ ...cardBox, display: 'grid', gap: 14 }}>
            <h2 style={{ margin: 0, fontSize: '1.2rem', color: 'var(--chartreuse)' }}>
              Homepage Copy &amp; Business Contacts
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 12 }}>
              <label style={fieldLbl}>
                <span>WhatsApp Business Number (digits w/ country code)</span>
                <input
                  value={settingsDraft.whatsappNumber || ''}
                  onChange={(e) => setSettingsDraft({ ...settingsDraft, whatsappNumber: e.target.value })}
                  style={adminInput}
                />
              </label>
              <label style={fieldLbl}>
                <span>Display Phone</span>
                <input
                  value={settingsDraft.phoneDisplay || ''}
                  onChange={(e) => setSettingsDraft({ ...settingsDraft, phoneDisplay: e.target.value })}
                  style={adminInput}
                />
              </label>
              <label style={fieldLbl}>
                <span>Contact Email</span>
                <input
                  value={settingsDraft.email || ''}
                  onChange={(e) => setSettingsDraft({ ...settingsDraft, email: e.target.value })}
                  style={adminInput}
                />
              </label>
              <label style={fieldLbl}>
                <span>Cities Served</span>
                <input
                  value={settingsDraft.city || ''}
                  onChange={(e) => setSettingsDraft({ ...settingsDraft, city: e.target.value })}
                  style={adminInput}
                />
              </label>
            </div>
            <label style={fieldLbl}>
              <span>Hero Subtext</span>
              <textarea
                rows={2}
                value={settingsDraft.heroSubtext || ''}
                onChange={(e) => setSettingsDraft({ ...settingsDraft, heroSubtext: e.target.value })}
                style={adminInput}
              />
            </label>
            <label style={fieldLbl}>
              <span>Focus Statement</span>
              <textarea
                rows={2}
                value={settingsDraft.focusStatement || ''}
                onChange={(e) => setSettingsDraft({ ...settingsDraft, focusStatement: e.target.value })}
                style={adminInput}
              />
            </label>
            <label style={fieldLbl}>
              <span>Google Maps Location URL</span>
              <input
                value={settingsDraft.googleMapsUrl || ''}
                onChange={(e) => setSettingsDraft({ ...settingsDraft, googleMapsUrl: e.target.value })}
                style={adminInput}
              />
            </label>
            <button type="submit" style={saveBtn}>
              Save Site Configuration
            </button>
          </form>
        )}
      </div>
    </main>
  );
}

function EnquiryRow({ enq, onSave, onDelete }) {
  const [status, setStatus] = useState(enq.status);
  const [notes, setNotes] = useState(enq.internal_notes || '');

  return (
    <div style={cardBox}>
      <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12, marginBottom: 10 }}>
        <div>
          <span className="font-mono-tag" style={{ color: 'var(--chartreuse)', marginRight: 10 }}>
            #{enq.id} · {enq.source}
          </span>
          <strong style={{ fontSize: '1.1rem' }}>{enq.business_name}</strong>{' '}
          <span style={{ color: 'var(--ink-muted)', fontSize: '0.88rem' }}>
            ({enq.business_type} · {enq.city})
          </span>
        </div>
        <span className="font-mono-tag" style={{ color: 'var(--ink-muted)', fontSize: '0.72rem' }}>
          {enq.created_at}
        </span>
      </div>

      <div style={{ fontSize: '0.88rem', color: '#d4d4dc', marginBottom: 8 }}>
        <strong>Contact:</strong> {enq.contact_name} · {enq.phone} · {enq.email}
        {enq.checker_score !== null && enq.checker_score !== undefined && (
          <span style={{ marginLeft: 12, color: 'var(--pink)', fontWeight: 700 }}>
            Checker Score: {enq.checker_score}%
          </span>
        )}
      </div>

      <div style={{ fontSize: '0.84rem', color: 'var(--ink-muted)', marginBottom: 12 }}>
        <strong>Services:</strong> {(enq.services_selected || []).join(', ')}
        {enq.package_interest ? ` · Package: ${enq.package_interest}` : ''}
        {enq.budget_range ? ` · Budget: ${enq.budget_range}` : ''}
      </div>

      {enq.goals && (
        <div style={{ padding: '8px 12px', borderRadius: 10, background: '#0A0A0C', fontSize: '0.84rem', marginBottom: 12 }}>
          {enq.goals}
        </div>
      )}

      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
        <select value={status} onChange={(e) => setStatus(e.target.value)} style={{ ...adminInput, width: 160 }}>
          {STATUS_OPTS.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
        <input
          placeholder="Internal studio notes..."
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          style={{ ...adminInput, flex: 1, minWidth: 200 }}
        />
        <button type="button" onClick={() => onSave({ status, internal_notes: notes })} style={saveBtn}>
          Save
        </button>
        <button type="button" onClick={onDelete} style={dangerBtn}>
          <Trash2 size={14} />
        </button>
      </div>
    </div>
  );
}

function PackageEditor({ pkg, onSave }) {
  const [draft, setDraft] = useState(pkg);

  return (
    <div style={{ ...cardBox, display: 'grid', gap: 12 }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 10 }}>
        <input
          value={draft.name}
          onChange={(e) => setDraft({ ...draft, name: e.target.value })}
          style={adminInput}
          placeholder="Package Name"
        />
        <input
          type="number"
          value={draft.price_inr ?? ''}
          onChange={(e) => setDraft({ ...draft, price_inr: e.target.value === '' ? null : Number(e.target.value) })}
          style={adminInput}
          placeholder="Price INR (leave blank for Custom Quote)"
        />
        <input
          value={draft.tagline}
          onChange={(e) => setDraft({ ...draft, tagline: e.target.value })}
          style={adminInput}
          placeholder="Tagline"
        />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 8 }}>
        {Object.entries(draft.features || {}).map(([k, v]) => (
          <label key={k} style={fieldLbl}>
            <span style={{ fontSize: '0.74rem' }}>{k}</span>
            <input
              value={v}
              onChange={(e) =>
                setDraft({ ...draft, features: { ...draft.features, [k]: e.target.value } })
              }
              style={adminInput}
            />
          </label>
        ))}
      </div>

      <button type="button" onClick={() => onSave(draft)} style={saveBtn}>
        Save {draft.name} Package
      </button>
    </div>
  );
}

const cardBox = {
  background: '#141418',
  border: '1px solid rgba(255,255,255,0.12)',
  borderRadius: 20,
  padding: 20,
};

const adminInput = {
  width: '100%',
  padding: '9px 12px',
  borderRadius: 10,
  border: '1px solid rgba(255,255,255,0.16)',
  background: '#0A0A0C',
  color: '#F7F4EF',
  fontSize: '0.88rem',
  fontFamily: 'inherit',
};

const fieldLbl = {
  display: 'grid',
  gap: 5,
  fontSize: '0.82rem',
  color: '#a1a1b0',
  fontWeight: 600,
};

const saveBtn = {
  padding: '9px 18px',
  borderRadius: 999,
  border: 'none',
  background: 'var(--chartreuse)',
  color: '#0A0A0C',
  fontWeight: 800,
  fontSize: '0.86rem',
  justifySelf: 'start',
};

const dangerBtn = {
  padding: '8px 12px',
  borderRadius: 999,
  border: '1px solid rgba(255,46,139,0.45)',
  background: 'rgba(255,46,139,0.12)',
  color: '#ff9ec7',
  fontWeight: 700,
  fontSize: '0.8rem',
};

const uploadBtn = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: 5,
  padding: '9px 12px',
  borderRadius: 10,
  background: 'var(--pink)',
  color: '#fff',
  fontWeight: 700,
  fontSize: '0.78rem',
  cursor: 'pointer',
  whiteSpace: 'nowrap',
};
