import React, { useEffect, useState, useCallback } from 'react';
import {
  LayoutDashboard,
  ClipboardList,
  Map,
  ShieldCheck,
  LogOut,
  ArrowLeft,
  Menu,
  X,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import { JABALPUR_WARDS } from '../data/wards';

interface AuthorityConsoleProps {
  onBackToLanding: () => void;
}

type AuthorityTab = 'overview' | 'queue' | 'wards' | 'requests';

interface AuthorityReport {
  id: string;
  category: string;
  ward: string;
  description: string;
  photo_path: string | null;
  status: 'submitted' | 'acknowledged' | 'in_progress' | 'resolved';
  assigned_to: string | null;
  created_at: string;
}

interface PendingRequest {
  id: string;
  applicant_id: string;
  requested_ward: string;
  reason: string;
  status: 'pending' | 'approved' | 'rejected';
  created_at: string;
}

export const AuthorityConsole: React.FC<AuthorityConsoleProps> = ({
  onBackToLanding,
}) => {
  const { user, role, displayName, assignedWards, signOut } = useAuth();
  const [tab, setTab] = useState<AuthorityTab>('overview');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const [reports, setReports] = useState<AuthorityReport[]>([]);
  const [selectedReport, setSelectedReport] = useState<AuthorityReport | null>(null);
  const [photoUrl, setPhotoUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // Filters
  const [search, setSearch] = useState('');
  const [wardFilter, setWardFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');

  // Update form
  const [newStatus, setNewStatus] = useState<AuthorityReport['status']>('acknowledged');
  const [updateNote, setUpdateNote] = useState('');

  // Admin-only requests
  const [requests, setRequests] = useState<PendingRequest[]>([]);

  const fetchPermittedReports = useCallback(async () => {
    if (!supabase || !user) return;
    setLoading(true);
    setErrorMsg('');
    try {
      const { data, error } = await supabase
        .from('reports')
        .select('id, category, ward, description, photo_path, status, assigned_to, created_at')
        .order('created_at', { ascending: false });
      if (error) throw error;
      setReports((data as AuthorityReport[]) || []);
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : 'Failed to load reports.');
    } finally {
      setLoading(false);
    }
  }, [user]);

  const fetchPendingRequests = useCallback(async () => {
    if (!supabase || role !== 'admin') return;
    const { data } = await supabase
      .from('authority_access_requests')
      .select('id, applicant_id, requested_ward, reason, status, created_at')
      .order('created_at', { ascending: false });
    setRequests((data as PendingRequest[]) || []);
  }, [role]);

  useEffect(() => {
    fetchPermittedReports();
    fetchPendingRequests();
  }, [fetchPermittedReports, fetchPendingRequests]);

  const selectReport = async (r: AuthorityReport) => {
    setSelectedReport(r);
    setNewStatus(r.status);
    setPhotoUrl(null);
    if (supabase && r.photo_path) {
      const { data } = await supabase.storage
        .from('report-photos')
        .createSignedUrl(r.photo_path, 300);
      if (data?.signedUrl) setPhotoUrl(data.signedUrl);
    }
  };

  const handleUpdateReport = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase || !user || !selectedReport) return;
    setErrorMsg('');
    setSuccessMsg('');
    if (!updateNote.trim()) {
      setErrorMsg('Please enter a short public update note.');
      return;
    }

    try {
      const { error: updReportErr } = await supabase
        .from('reports')
        .update({
          status: newStatus,
          assigned_to: user.id,
          updated_at: new Date().toISOString(),
        })
        .eq('id', selectedReport.id);
      if (updReportErr) throw updReportErr;

      const { error: insUpdErr } = await supabase.from('report_updates').insert({
        report_id: selectedReport.id,
        status: newStatus,
        note: updateNote.trim(),
        author_id: user.id,
      });
      if (insUpdErr) throw insUpdErr;

      setUpdateNote('');
      setSuccessMsg('Report status updated.');
      await fetchPermittedReports();
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : 'Failed to update report.');
    }
  };

  const handleReviewRequest = async (requestId: string, approve: boolean) => {
    if (!supabase || role !== 'admin') return;
    setErrorMsg('');
    setSuccessMsg('');
    try {
      const { error } = await supabase.rpc('approve_authority_request', {
        request_id: requestId,
        approve,
      });
      if (error) throw error;
      setSuccessMsg(approve ? 'Authority access approved.' : 'Request rejected.');
      await fetchPendingRequests();
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : 'Action failed.');
    }
  };

  const filteredReports = reports.filter((r) => {
    if (wardFilter !== 'all' && r.ward !== wardFilter) return false;
    if (statusFilter !== 'all' && r.status !== statusFilter) return false;
    if (categoryFilter !== 'all' && r.category !== categoryFilter) return false;
    if (
      search.trim() &&
      !r.description.toLowerCase().includes(search.toLowerCase()) &&
      !r.ward.toLowerCase().includes(search.toLowerCase())
    ) {
      return false;
    }
    return true;
  });

  const counts = {
    submitted: reports.filter((r) => r.status === 'submitted').length,
    acknowledged: reports.filter((r) => r.status === 'acknowledged').length,
    inProgress: reports.filter((r) => r.status === 'in_progress').length,
    resolved: reports.filter((r) => r.status === 'resolved').length,
  };

  const navItems: Array<{ id: AuthorityTab; label: string; icon: React.ReactNode }> = [
    { id: 'overview', label: 'Overview', icon: <LayoutDashboard size={18} /> },
    { id: 'queue', label: 'Report Queue', icon: <ClipboardList size={18} /> },
    { id: 'wards', label: 'Assigned Wards', icon: <Map size={18} /> },
    ...(role === 'admin'
      ? [{ id: 'requests' as AuthorityTab, label: 'Access Requests (Admin)', icon: <ShieldCheck size={18} /> }]
      : []),
  ];

  const renderSidebar = () => (
    <>
      <div>
        <div style={{ fontWeight: 800, fontSize: '1.05rem', color: 'var(--cyan)', marginBottom: '0.25rem' }}>
          Authority Console
        </div>
        <div style={{ fontSize: '0.8rem', color: '#94a3b8', marginBottom: '1.25rem' }}>
          {displayName || user?.email} · Role: {role.toUpperCase()}
        </div>
        <nav aria-label="Authority console navigation">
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

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', paddingTop: '1rem', borderTop: '1px solid rgba(255,255,255,0.12)' }}>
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
      <aside className="dash-sidebar authority">{renderSidebar()}</aside>

      <main className="dash-main">
        <div className="dash-mobile-bar">
          <strong>Authority Console ({role})</strong>
          <button
            type="button"
            className="icon-btn"
            onClick={() => setMobileNavOpen((p) => !p)}
            aria-label="Toggle authority menu"
          >
            {mobileNavOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {mobileNavOpen && (
          <div className="panel-card" style={{ marginBottom: '1.25rem' }}>
            {renderSidebar()}
          </div>
        )}

        <div className="demo-banner" role="note" style={{ marginBottom: '1.25rem' }}>
          <AlertCircle size={16} aria-hidden="true" />
          <span>
            Prototype Authority Console · Not connected to official Jabalpur Municipal
            Corporation systems.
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
              Permitted Ward Overview
            </h1>
            <div className="dash-stats-grid">
              <div className="panel-card">
                <div className="stat-val">{counts.submitted}</div>
                <div className="stat-lbl">Incoming (Submitted)</div>
              </div>
              <div className="panel-card">
                <div className="stat-val">{counts.acknowledged}</div>
                <div className="stat-lbl">Acknowledged</div>
              </div>
              <div className="panel-card">
                <div className="stat-val">{counts.inProgress}</div>
                <div className="stat-lbl">In Progress</div>
              </div>
              <div className="panel-card">
                <div className="stat-val">{counts.resolved}</div>
                <div className="stat-lbl">Resolved</div>
              </div>
            </div>
          </div>
        )}

        {tab === 'queue' && (
          <div>
            <div className="controls-bar">
              <input
                type="text"
                className="form-input"
                style={{ maxWidth: 240 }}
                placeholder="Search ward or description..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <select className="form-select" style={{ maxWidth: 170 }} value={wardFilter} onChange={(e) => setWardFilter(e.target.value)}>
                <option value="all">All Wards</option>
                {JABALPUR_WARDS.map((w) => (
                  <option key={w} value={w}>{w}</option>
                ))}
              </select>
              <select className="form-select" style={{ maxWidth: 160 }} value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
                <option value="all">All Statuses</option>
                <option value="submitted">Submitted</option>
                <option value="acknowledged">Acknowledged</option>
                <option value="in_progress">In Progress</option>
                <option value="resolved">Resolved</option>
              </select>
              <select className="form-select" style={{ maxWidth: 170 }} value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)}>
                <option value="all">All Categories</option>
                <option value="waterlogging">Waterlogging</option>
                <option value="blocked_drain">Blocked drain</option>
                <option value="submerged_hazard">Submerged hazard</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div className="cards-2">
              <div className="panel-card">
                <h2 style={{ margin: '0 0 1rem', fontSize: '1.2rem' }}>Report Queue</h2>
                {loading ? (
                  <p>Loading...</p>
                ) : filteredReports.length === 0 ? (
                  <p style={{ color: 'var(--text-muted)' }}>No matching reports in your permitted wards.</p>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                    {filteredReports.map((r) => (
                      <button
                        key={r.id}
                        type="button"
                        className="panel-card"
                        style={{
                          textAlign: 'start',
                          cursor: 'pointer',
                          padding: '0.85rem',
                          borderColor: selectedReport?.id === r.id ? 'var(--violet)' : 'var(--border-subtle)',
                        }}
                        onClick={() => selectReport(r)}
                      >
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', fontWeight: 700, color: 'var(--violet)' }}>
                          <span>{r.ward} · {r.category}</span>
                          <span>{r.status}</span>
                        </div>
                        <div style={{ fontSize: '0.9rem', marginTop: '0.25rem' }}>
                          {r.description.slice(0, 80)}
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="panel-card">
                <h2 style={{ margin: '0 0 1rem', fontSize: '1.2rem' }}>Report Detail &amp; Action</h2>
                {!selectedReport ? (
                  <p style={{ color: 'var(--text-muted)' }}>Select a report from the queue.</p>
                ) : (
                  <div>
                    <p><strong>Ward:</strong> {selectedReport.ward}</p>
                    <p><strong>Description:</strong> {selectedReport.description}</p>
                    {photoUrl && (
                      <img
                        src={photoUrl}
                        alt="Report attachment"
                        style={{ width: '100%', maxHeight: 220, objectFit: 'cover', borderRadius: 12, marginBottom: '1rem' }}
                      />
                    )}
                    <form onSubmit={handleUpdateReport}>
                      <div className="form-field" style={{ marginBottom: '0.85rem' }}>
                        <label htmlFor="auth-status" className="form-label">Update Status</label>
                        <select
                          id="auth-status"
                          className="form-select"
                          value={newStatus}
                          onChange={(e) => setNewStatus(e.target.value as AuthorityReport['status'])}
                        >
                          <option value="acknowledged">Acknowledged</option>
                          <option value="in_progress">In Progress</option>
                          <option value="resolved">Resolved</option>
                        </select>
                      </div>
                      <div className="form-field" style={{ marginBottom: '1rem' }}>
                        <label htmlFor="auth-note" className="form-label">Public Update Note</label>
                        <textarea
                          id="auth-note"
                          rows={2}
                          className="form-textarea"
                          placeholder="Add a short status note..."
                          value={updateNote}
                          onChange={(e) => setUpdateNote(e.target.value)}
                        />
                      </div>
                      <button type="submit" className="btn btn-primary">
                        Save Status Update
                      </button>
                    </form>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {tab === 'wards' && (
          <div className="panel-card" style={{ maxWidth: 640 }}>
            <h1 style={{ margin: '0 0 0.75rem', fontSize: '1.35rem' }}>Approved Jurisdiction</h1>
            {role === 'admin' ? (
              <p>As an <strong>Admin</strong>, you have oversight across all Jabalpur demo wards.</p>
            ) : assignedWards.length === 0 ? (
              <p style={{ color: 'var(--text-muted)' }}>No wards assigned yet.</p>
            ) : (
              <ul style={{ paddingInlineStart: '1.2rem' }}>
                {assignedWards.map((w) => (
                  <li key={w} style={{ marginBottom: '0.4rem', fontWeight: 600 }}>{w}</li>
                ))}
              </ul>
            )}
          </div>
        )}

        {tab === 'requests' && role === 'admin' && (
          <div className="panel-card">
            <h1 style={{ margin: '0 0 1rem', fontSize: '1.35rem' }}>Authority Access Requests</h1>
            {requests.length === 0 ? (
              <p style={{ color: 'var(--text-muted)' }}>No authority access requests.</p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {requests.map((req) => (
                  <div
                    key={req.id}
                    style={{
                      padding: '1rem',
                      borderRadius: 12,
                      border: '1px solid var(--border-subtle)',
                      display: 'flex',
                      flexWrap: 'wrap',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: '1rem',
                    }}
                  >
                    <div>
                      <div style={{ fontWeight: 700 }}>
                        Ward: {req.requested_ward} · Status: {req.status}
                      </div>
                      <div style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                        {req.reason}
                      </div>
                    </div>
                    {req.status === 'pending' && (
                      <div style={{ display: 'flex', gap: '0.5rem' }}>
                        <button
                          type="button"
                          className="btn btn-primary"
                          onClick={() => handleReviewRequest(req.id, true)}
                        >
                          Approve
                        </button>
                        <button
                          type="button"
                          className="btn btn-outline"
                          onClick={() => handleReviewRequest(req.id, false)}
                        >
                          Reject
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
};
