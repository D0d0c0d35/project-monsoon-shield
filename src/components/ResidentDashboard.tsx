import React, { useEffect, useState, useCallback } from 'react';
import {
  LayoutDashboard,
  FilePlus2,
  ListChecks,
  UserCheck,
  User,
  LogOut,
  ArrowLeft,
  Menu,
  X,
  CheckCircle2,
  AlertCircle,
  Camera,
} from 'lucide-react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import { JABALPUR_WARDS } from '../data/wards';
import { Language } from '../types';

interface ResidentDashboardProps {
  onBackToLanding: () => void;
  onLanguageChange: (lang: Language) => void;
}

type ResidentTab = 'overview' | 'submit' | 'reports' | 'profile' | 'authority-request';

interface DbReport {
  id: string;
  category: 'waterlogging' | 'blocked_drain' | 'submerged_hazard' | 'other';
  ward: string;
  description: string;
  photo_path: string | null;
  status: 'submitted' | 'acknowledged' | 'in_progress' | 'resolved';
  created_at: string;
}

interface DbReportUpdate {
  id: string;
  report_id: string;
  status: string;
  note: string;
  created_at: string;
}

interface DbAccessRequest {
  id: string;
  requested_ward: string;
  reason: string;
  status: 'pending' | 'approved' | 'rejected';
  created_at: string;
}

export const ResidentDashboard: React.FC<ResidentDashboardProps> = ({
  onBackToLanding,
  onLanguageChange,
}) => {
  const { user, displayName, preferredLanguage, role, signOut, refreshAuthData } = useAuth();
  const [tab, setTab] = useState<ResidentTab>('overview');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const [reports, setReports] = useState<DbReport[]>([]);
  const [selectedReport, setSelectedReport] = useState<DbReport | null>(null);
  const [updates, setUpdates] = useState<DbReportUpdate[]>([]);
  const [photoUrl, setPhotoUrl] = useState<string | null>(null);
  const [loadingReports, setLoadingReports] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // Submit form state
  const [category, setCategory] = useState<DbReport['category']>('waterlogging');
  const [ward, setWard] = useState<string>(JABALPUR_WARDS[0]);
  const [description, setDescription] = useState('');
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [submitting, setSubmitting] = useState(false);

  // Profile form state
  const [editName, setEditName] = useState(displayName);
  const [editLang, setEditLang] = useState<Language>(preferredLanguage);

  // Authority request state
  const [reqWard, setReqWard] = useState<string>(JABALPUR_WARDS[0]);
  const [reqReason, setReqReason] = useState('');
  const [myRequests, setMyRequests] = useState<DbAccessRequest[]>([]);

  useEffect(() => {
    setEditName(displayName);
    setEditLang(preferredLanguage);
  }, [displayName, preferredLanguage]);

  const fetchMyReports = useCallback(async () => {
    if (!supabase || !user) return;
    setLoadingReports(true);
    setErrorMsg('');
    try {
      const { data, error } = await supabase
        .from('reports')
        .select('id, category, ward, description, photo_path, status, created_at')
        .eq('owner_id', user.id)
        .order('created_at', { ascending: false });
      if (error) throw error;
      setReports((data as DbReport[]) || []);
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : 'Failed to load reports.');
    } finally {
      setLoadingReports(false);
    }
  }, [user]);

  const fetchMyRequests = useCallback(async () => {
    if (!supabase || !user) return;
    const { data } = await supabase
      .from('authority_access_requests')
      .select('id, requested_ward, reason, status, created_at')
      .eq('applicant_id', user.id)
      .order('created_at', { ascending: false });
    setMyRequests((data as DbAccessRequest[]) || []);
  }, [user]);

  useEffect(() => {
    fetchMyReports();
    fetchMyRequests();
  }, [fetchMyReports, fetchMyRequests]);

  const openReportDetail = async (r: DbReport) => {
    setSelectedReport(r);
    setPhotoUrl(null);
    setUpdates([]);
    if (!supabase) return;

    const { data: updData } = await supabase
      .from('report_updates')
      .select('id, report_id, status, note, created_at')
      .eq('report_id', r.id)
      .order('created_at', { ascending: true });
    setUpdates((updData as DbReportUpdate[]) || []);

    if (r.photo_path) {
      const { data: signed } = await supabase.storage
        .from('report-photos')
        .createSignedUrl(r.photo_path, 300);
      if (signed?.signedUrl) setPhotoUrl(signed.signedUrl);
    }
  };

  const handleSubmitReport = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase || !user) return;
    setErrorMsg('');
    setSuccessMsg('');

    if (description.trim().length < 5) {
      setErrorMsg('Please enter a short description (at least 5 characters).');
      return;
    }

    if (photoFile) {
      const allowed = ['image/jpeg', 'image/png', 'image/webp'];
      if (!allowed.includes(photoFile.type)) {
        setErrorMsg('Photo must be JPEG, PNG, or WebP.');
        return;
      }
      if (photoFile.size > 5 * 1024 * 1024) {
        setErrorMsg('Photo must be 5 MB or smaller.');
        return;
      }
    }

    setSubmitting(true);
    try {
      let uploadedPath: string | null = null;
      if (photoFile) {
        const ext = photoFile.name.split('.').pop() || 'jpg';
        const filePath = `${user.id}/${Date.now()}.${ext}`;
        const { error: uploadErr } = await supabase.storage
          .from('report-photos')
          .upload(filePath, photoFile, { upsert: false });
        if (uploadErr) throw uploadErr;
        uploadedPath = filePath;
      }

      const { error: insertErr } = await supabase.from('reports').insert({
        owner_id: user.id,
        category,
        ward,
        description: description.trim(),
        photo_path: uploadedPath,
        status: 'submitted',
      });
      if (insertErr) throw insertErr;

      setDescription('');
      setPhotoFile(null);
      setSuccessMsg('Report submitted to your prototype account.');
      await fetchMyReports();
      setTab('reports');
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : 'Failed to submit report.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase || !user) return;
    setErrorMsg('');
    setSuccessMsg('');
    try {
      const { error } = await supabase
        .from('profiles')
        .update({
          display_name: editName.trim(),
          preferred_language: editLang,
          updated_at: new Date().toISOString(),
        })
        .eq('id', user.id);
      if (error) throw error;
      onLanguageChange(editLang);
      await refreshAuthData();
      setSuccessMsg('Profile preferences saved.');
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : 'Failed to update profile.');
    }
  };

  const handleRequestAuthority = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase || !user) return;
    setErrorMsg('');
    setSuccessMsg('');
    if (reqReason.trim().length < 5) {
      setErrorMsg('Please provide a brief reason (at least 5 characters).');
      return;
    }
    try {
      const { error } = await supabase.from('authority_access_requests').insert({
        applicant_id: user.id,
        requested_ward: reqWard,
        reason: reqReason.trim(),
        status: 'pending',
      });
      if (error) throw error;
      setReqReason('');
      setSuccessMsg('Authority access request submitted for admin review.');
      await fetchMyRequests();
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : 'Failed to submit request.');
    }
  };

  const counts = {
    total: reports.length,
    submitted: reports.filter((r) => r.status === 'submitted').length,
    inProgress: reports.filter((r) => r.status === 'acknowledged' || r.status === 'in_progress').length,
    resolved: reports.filter((r) => r.status === 'resolved').length,
  };

  const navItems: Array<{ id: ResidentTab; label: string; icon: React.ReactNode }> = [
    { id: 'overview', label: 'Overview', icon: <LayoutDashboard size={18} /> },
    { id: 'submit', label: 'Submit a Report', icon: <FilePlus2 size={18} /> },
    { id: 'reports', label: 'My Reports', icon: <ListChecks size={18} /> },
    { id: 'profile', label: 'Profile & Language', icon: <User size={18} /> },
    { id: 'authority-request', label: 'Request Authority Access', icon: <UserCheck size={18} /> },
  ];

  const renderSidebarContent = () => (
    <>
      <div>
        <div style={{ fontWeight: 800, fontSize: '1.05rem', marginBottom: '0.25rem' }}>
          Resident Dashboard
        </div>
        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '1.25rem' }}>
          {displayName || user?.email} · Role: {role}
        </div>
        <nav aria-label="Resident dashboard navigation">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`dash-nav-btn ${tab === item.id ? 'active' : ''}`}
              onClick={() => {
                setTab(item.id);
                setMobileNavOpen(false);
                setErrorMsg('');
                setSuccessMsg('');
              }}
            >
              {item.icon}
              <span>{item.label}</span>
            </button>
          ))}
        </nav>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', paddingTop: '1rem', borderTop: '1px solid var(--border-subtle)' }}>
        <button type="button" className="dash-nav-btn" onClick={onBackToLanding}>
          <ArrowLeft size={18} />
          <span>Public Risk Map</span>
        </button>
        <button type="button" className="dash-nav-btn" onClick={signOut}>
          <LogOut size={18} />
          <span>Sign Out</span>
        </button>
      </div>
    </>
  );

  return (
    <div className="dash-shell">
      <aside className="dash-sidebar">{renderSidebarContent()}</aside>

      <main className="dash-main">
        <div className="dash-mobile-bar">
          <strong>Resident Dashboard</strong>
          <button
            type="button"
            className="icon-btn"
            onClick={() => setMobileNavOpen((p) => !p)}
            aria-label="Toggle dashboard menu"
          >
            {mobileNavOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {mobileNavOpen && (
          <div className="panel-card" style={{ marginBottom: '1.25rem' }}>
            {renderSidebarContent()}
          </div>
        )}

        <div className="demo-banner" role="note" style={{ marginBottom: '1.25rem' }}>
          <AlertCircle size={16} aria-hidden="true" />
          <span>
            Prototype Notice: Submitting a report here does not guarantee an official
            municipal response unless connected to a verified authority workflow.
          </span>
        </div>

        {errorMsg && (
          <div className="error-text" role="alert" style={{ marginBottom: '1rem' }}>
            {errorMsg}
          </div>
        )}
        {successMsg && (
          <div className="success-banner" role="status">
            <CheckCircle2 size={16} style={{ verticalAlign: 'middle', marginInlineEnd: 6 }} />
            {successMsg}
          </div>
        )}

        {tab === 'overview' && (
          <div>
            <h1 className="section-heading" style={{ fontSize: '1.75rem' }}>
              Welcome, {displayName || 'Resident'}
            </h1>
            <div className="dash-stats-grid">
              <div className="panel-card">
                <div className="stat-val">{counts.total}</div>
                <div className="stat-lbl">Total Reports</div>
              </div>
              <div className="panel-card">
                <div className="stat-val">{counts.submitted}</div>
                <div className="stat-lbl">Submitted</div>
              </div>
              <div className="panel-card">
                <div className="stat-val">{counts.inProgress}</div>
                <div className="stat-lbl">In Review / Progress</div>
              </div>
              <div className="panel-card">
                <div className="stat-val">{counts.resolved}</div>
                <div className="stat-lbl">Resolved</div>
              </div>
            </div>

            <div className="panel-card">
              <h2 style={{ margin: '0 0 0.75rem', fontSize: '1.1rem' }}>Recent Activity</h2>
              {loadingReports ? (
                <p>Loading your reports...</p>
              ) : reports.length === 0 ? (
                <p style={{ color: 'var(--text-muted)' }}>
                  You have not submitted any reports yet.
                </p>
              ) : (
                <ul style={{ margin: 0, paddingInlineStart: '1.2rem' }}>
                  {reports.slice(0, 5).map((r) => (
                    <li key={r.id} style={{ marginBottom: '0.45rem' }}>
                      <strong>{r.ward}</strong> ({r.category.replace('_', ' ')}) —{' '}
                      <span>{r.status}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        )}

        {tab === 'submit' && (
          <div className="panel-card" style={{ maxWidth: 640 }}>
            <h1 style={{ margin: '0 0 0.5rem', fontSize: '1.45rem' }}>Submit a Report</h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1.25rem' }}>
              Privacy note: Select a neighborhood/ward only. Do not enter your home address
              or phone number.
            </p>
            <form onSubmit={handleSubmitReport} noValidate>
              <div className="form-field" style={{ marginBottom: '1rem' }}>
                <label htmlFor="res-cat" className="form-label">Category</label>
                <select
                  id="res-cat"
                  className="form-select"
                  value={category}
                  onChange={(e) => setCategory(e.target.value as DbReport['category'])}
                >
                  <option value="waterlogging">Waterlogging</option>
                  <option value="blocked_drain">Blocked drain</option>
                  <option value="submerged_hazard">Submerged hazard</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div className="form-field" style={{ marginBottom: '1rem' }}>
                <label htmlFor="res-ward" className="form-label">Neighborhood / Ward</label>
                <select
                  id="res-ward"
                  className="form-select"
                  value={ward}
                  onChange={(e) => setWard(e.target.value)}
                >
                  {JABALPUR_WARDS.map((w) => (
                    <option key={w} value={w}>{w}</option>
                  ))}
                </select>
              </div>

              <div className="form-field" style={{ marginBottom: '1rem' }}>
                <label htmlFor="res-desc" className="form-label">Short Description *</label>
                <textarea
                  id="res-desc"
                  rows={3}
                  className="form-textarea"
                  placeholder="Describe the waterlogging or drainage issue..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                />
              </div>

              <div className="form-field" style={{ marginBottom: '1.25rem' }}>
                <label htmlFor="res-photo" className="form-label">
                  Optional Private Photo (JPEG/PNG/WebP, max 5 MB)
                </label>
                <label htmlFor="res-photo" className="btn btn-outline" style={{ width: 'fit-content' }}>
                  <Camera size={16} />
                  <span>{photoFile ? photoFile.name : 'Choose Photo'}</span>
                </label>
                <input
                  id="res-photo"
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  style={{ display: 'none' }}
                  onChange={(e) => setPhotoFile(e.target.files?.[0] || null)}
                />
              </div>

              <button type="submit" className="btn btn-primary" disabled={submitting}>
                {submitting ? 'Submitting...' : 'Submit Report'}
              </button>
            </form>
          </div>
        )}

        {tab === 'reports' && (
          <div className="cards-2">
            <div className="panel-card">
              <h1 style={{ margin: '0 0 1rem', fontSize: '1.3rem' }}>My Reports</h1>
              {loadingReports ? (
                <p>Loading...</p>
              ) : reports.length === 0 ? (
                <p style={{ color: 'var(--text-muted)' }}>No reports found.</p>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                  {reports.map((r) => (
                    <button
                      key={r.id}
                      type="button"
                      className="panel-card"
                      style={{
                        textAlign: 'start',
                        cursor: 'pointer',
                        padding: '0.9rem',
                        borderColor:
                          selectedReport?.id === r.id ? 'var(--violet)' : 'var(--border-subtle)',
                      }}
                      onClick={() => openReportDetail(r)}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', fontWeight: 700, color: 'var(--violet)' }}>
                        <span>{r.ward}</span>
                        <span>{r.status}</span>
                      </div>
                      <div style={{ fontSize: '0.92rem', marginTop: '0.25rem' }}>
                        {r.description.slice(0, 80)}
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="panel-card">
              <h2 style={{ margin: '0 0 1rem', fontSize: '1.2rem' }}>Report Detail &amp; Timeline</h2>
              {!selectedReport ? (
                <p style={{ color: 'var(--text-muted)' }}>Select a report to view details.</p>
              ) : (
                <div>
                  <p><strong>Ward:</strong> {selectedReport.ward}</p>
                  <p><strong>Category:</strong> {selectedReport.category.replace('_', ' ')}</p>
                  <p><strong>Status:</strong> {selectedReport.status}</p>
                  <p><strong>Description:</strong> {selectedReport.description}</p>
                  {photoUrl && (
                    <img
                      src={photoUrl}
                      alt="Uploaded report observation"
                      style={{ width: '100%', maxHeight: 220, objectFit: 'cover', borderRadius: 12, marginBottom: '1rem' }}
                    />
                  )}
                  <h3 style={{ fontSize: '1rem', marginTop: '1rem' }}>Authority Updates</h3>
                  {updates.length === 0 ? (
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem' }}>
                      No authority updates yet.
                    </p>
                  ) : (
                    <ul style={{ paddingInlineStart: '1.2rem', fontSize: '0.9rem' }}>
                      {updates.map((u) => (
                        <li key={u.id} style={{ marginBottom: '0.4rem' }}>
                          <strong>[{u.status}]</strong> {u.note}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )}
            </div>
          </div>
        )}

        {tab === 'profile' && (
          <div className="panel-card" style={{ maxWidth: 520 }}>
            <h1 style={{ margin: '0 0 1rem', fontSize: '1.35rem' }}>Profile &amp; Language</h1>
            <form onSubmit={handleSaveProfile}>
              <div className="form-field" style={{ marginBottom: '1rem' }}>
                <label htmlFor="prof-name" className="form-label">Display Name</label>
                <input
                  id="prof-name"
                  type="text"
                  className="form-input"
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                />
              </div>
              <div className="form-field" style={{ marginBottom: '1.25rem' }}>
                <label htmlFor="prof-lang" className="form-label">Preferred Language</label>
                <select
                  id="prof-lang"
                  className="form-select"
                  value={editLang}
                  onChange={(e) => setEditLang(e.target.value as Language)}
                >
                  <option value="en">English</option>
                  <option value="hi">हिंदी</option>
                  <option value="mr">मराठी</option>
                  <option value="ur">اردو</option>
                </select>
              </div>
              <button type="submit" className="btn btn-primary">Save Preferences</button>
            </form>
          </div>
        )}

        {tab === 'authority-request' && (
          <div className="cards-2">
            <div className="panel-card">
              <h1 style={{ margin: '0 0 0.5rem', fontSize: '1.35rem' }}>Request Authority Access</h1>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1rem' }}>
                Authority access is only granted after an authorized administrator reviews and
                approves your request.
              </p>
              <form onSubmit={handleRequestAuthority}>
                <div className="form-field" style={{ marginBottom: '1rem' }}>
                  <label htmlFor="req-ward" className="form-label">Requested Ward</label>
                  <select
                    id="req-ward"
                    className="form-select"
                    value={reqWard}
                    onChange={(e) => setReqWard(e.target.value)}
                  >
                    {JABALPUR_WARDS.map((w) => (
                      <option key={w} value={w}>{w}</option>
                    ))}
                  </select>
                </div>
                <div className="form-field" style={{ marginBottom: '1rem' }}>
                  <label htmlFor="req-reason" className="form-label">Reason / Role Context</label>
                  <textarea
                    id="req-reason"
                    rows={3}
                    className="form-textarea"
                    placeholder="Briefly explain your ward coordination role..."
                    value={reqReason}
                    onChange={(e) => setReqReason(e.target.value)}
                  />
                </div>
                <button type="submit" className="btn btn-primary">Submit Request</button>
              </form>
            </div>

            <div className="panel-card">
              <h2 style={{ margin: '0 0 1rem', fontSize: '1.15rem' }}>Your Requests</h2>
              {myRequests.length === 0 ? (
                <p style={{ color: 'var(--text-muted)' }}>No requests submitted.</p>
              ) : (
                <ul style={{ paddingInlineStart: '1.2rem' }}>
                  {myRequests.map((req) => (
                    <li key={req.id} style={{ marginBottom: '0.5rem' }}>
                      <strong>{req.requested_ward}</strong> — <span>{req.status}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
};
