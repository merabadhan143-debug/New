import React, {useCallback, useEffect, useState} from 'react';
import {Download, Lock, LogOut, RefreshCw, ShieldCheck, Trash2} from 'lucide-react';
import {ROUTES} from '../data/routes';
import {SeoHead} from '../components/SeoHead';

interface EnquiryRecord {
  id: string;
  referenceId: string;
  fullName: string;
  phone: string;
  email: string;
  serviceRequired: string;
  currentCity: string;
  preferredDate: string;
  message: string;
  sourcePage: string;
  status: 'New' | 'Contacted' | 'Consultation Scheduled' | 'Completed' | 'Closed';
  submittedAt: string;
}

const STATUS_OPTIONS: EnquiryRecord['status'][] = [
  'New',
  'Contacted',
  'Consultation Scheduled',
  'Completed',
  'Closed',
];

function csvCell(value: string): string {
  const safe = /^[=+\-@\t\r]/.test(value) ? `'${value}` : value;
  return `"${safe.replace(/"/g, '""')}"`;
}

export function AdminPortalPage() {
  const [token, setToken] = useState<string>('');
  const [statusLoading, setStatusLoading] = useState(true);
  const [claimed, setClaimed] = useState(false);
  const [envConfigured, setEnvConfigured] = useState(false);
  const [passcode, setPasscode] = useState('');
  const [confirmPasscode, setConfirmPasscode] = useState('');
  const [authError, setAuthError] = useState('');
  const [authBusy, setAuthBusy] = useState(false);

  const [enquiries, setEnquiries] = useState<EnquiryRecord[]>([]);
  const [loadingList, setLoadingList] = useState(false);
  const [listError, setListError] = useState('');

  const fetchStatus = useCallback(async () => {
    setStatusLoading(true);
    try {
      const res = await fetch('/api/admin/status');
      const data = await res.json();
      setClaimed(Boolean(data.claimed));
      setEnvConfigured(Boolean(data.envConfigured));
    } catch {
      setAuthError('Could not connect to the backend server.');
    } finally {
      setStatusLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchStatus();
  }, [fetchStatus]);

  const loadEnquiries = useCallback(async (activeToken: string) => {
    setLoadingList(true);
    setListError('');
    try {
      const res = await fetch('/api/admin/enquiries', {
        headers: {Authorization: `Bearer ${activeToken}`},
      });
      if (res.status === 401) {
        setToken('');
        return;
      }
      const data = await res.json();
      setEnquiries(Array.isArray(data.enquiries) ? data.enquiries : []);
    } catch {
      setListError('Failed to fetch enquiry records.');
    } finally {
      setLoadingList(false);
    }
  }, []);

  useEffect(() => {
    if (token) {
      void loadEnquiries(token);
    }
  }, [token, loadEnquiries]);

  const handleSetup = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    if (passcode.length < 8) {
      setAuthError('Choose a password of at least 8 characters.');
      return;
    }
    if (passcode !== confirmPasscode) {
      setAuthError('Passwords do not match.');
      return;
    }
    setAuthBusy(true);
    try {
      const res = await fetch('/api/admin/setup', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({passcode}),
      });
      const data = await res.json();
      if (!res.ok || !data.token) {
        setAuthError(data.error || 'Could not complete setup.');
        return;
      }
      setClaimed(true);
      setPasscode('');
      setConfirmPasscode('');
      setToken(data.token);
    } catch {
      setAuthError('Network error during setup.');
    } finally {
      setAuthBusy(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setAuthBusy(true);
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({passcode}),
      });
      const data = await res.json();
      if (!res.ok || !data.token) {
        setAuthError(data.error || 'Invalid password.');
        return;
      }
      setPasscode('');
      setToken(data.token);
    } catch {
      setAuthError('Network error while signing in.');
    } finally {
      setAuthBusy(false);
    }
  };

  const handleLogout = async () => {
    if (token) {
      await fetch('/api/admin/logout', {
        method: 'POST',
        headers: {Authorization: `Bearer ${token}`},
      }).catch(() => {});
    }
    setToken('');
    setEnquiries([]);
  };

  const handleStatusChange = async (id: string, status: EnquiryRecord['status']) => {
    try {
      const res = await fetch(`/api/admin/enquiries/${encodeURIComponent(id)}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({status}),
      });
      if (res.ok) {
        setEnquiries((prev) => prev.map((item) => (item.id === id ? {...item, status} : item)));
      }
    } catch {
      setListError('Could not update enquiry status.');
    }
  };

  const handleDelete = async (id: string) => {
    try {
      const res = await fetch(`/api/admin/enquiries/${encodeURIComponent(id)}`, {
        method: 'DELETE',
        headers: {Authorization: `Bearer ${token}`},
      });
      if (res.ok) {
        setEnquiries((prev) => prev.filter((item) => item.id !== id));
      }
    } catch {
      setListError('Could not delete enquiry.');
    }
  };

  const handleExportCsv = () => {
    const headers = [
      'Reference ID',
      'Submitted At',
      'Full Name',
      'Phone',
      'Email',
      'Service',
      'City',
      'Preferred Date',
      'Status',
      'Source Page',
      'Message',
    ];
    const rows = enquiries.map((e) =>
      [
        e.referenceId,
        e.submittedAt,
        e.fullName,
        e.phone,
        e.email,
        e.serviceRequired,
        e.currentCity,
        e.preferredDate,
        e.status,
        e.sourcePage,
        e.message,
      ]
        .map(csvCell)
        .join(',')
    );
    const csv = [headers.join(','), ...rows].join('\n');
    const blob = new Blob([csv], {type: 'text/csv;charset=utf-8;'});
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `mera-bandhan-enquiries-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <>
      <SeoHead
        title="Consultant Portal | Mera Bandhan"
        description="Private authenticated portal for managing Mera Bandhan customer enquiries."
        path={ROUTES.admin}
        noIndex
      />

      <section className="min-h-[70vh] py-14 sm:py-20 bg-[#FFF9F0]">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          {!token ? (
            <div className="mx-auto max-w-md rounded-xl bg-[#FFFFFF] border border-[#C6A15B]/35 p-7 sm:p-9 space-y-6">
              <div className="space-y-2 text-center">
                <div className="mx-auto h-11 w-11 rounded-full bg-[#F5ECEE] text-[#681C32] flex items-center justify-center">
                  <Lock className="h-5 w-5" />
                </div>
                <h1 className="text-3xl font-semibold text-[#681C32]">Consultant Portal</h1>
                <p className="text-sm text-[#5C534E]">
                  {statusLoading
                    ? 'Checking access configuration...'
                    : claimed
                      ? 'Sign in to review confidential customer enquiries.'
                      : 'Set your one-time admin password to protect enquiry records.'}
                </p>
              </div>

              {!statusLoading && !claimed && (
                <p className="rounded-lg bg-[#FDF6E8] border border-[#C6A15B]/45 p-3 text-xs text-[#5C534E] leading-relaxed">
                  First-run setup: Because <code className="text-[#681C32]">ADMIN_PASSCODE</code> is not set in server secrets yet, you can claim an admin password below. Setting <code className="text-[#681C32]">ADMIN_PASSCODE</code> in environment secrets always overrides this password.
                </p>
              )}

              {authError && (
                <p role="alert" className="rounded-lg bg-[#FDF2F2] border border-[#B91C1C]/25 p-3 text-xs text-[#991B1B]">
                  {authError}
                </p>
              )}

              {!statusLoading && (
                <form onSubmit={claimed ? handleLogin : handleSetup} className="space-y-4">
                  <div className="space-y-1.5">
                    <label htmlFor="admin-pass" className="block text-xs font-medium text-[#292929]">
                      {claimed ? 'Admin Password' : 'Create Admin Password (min 8 chars)'}
                    </label>
                    <input
                      id="admin-pass"
                      type="password"
                      required
                      value={passcode}
                      onChange={(e) => setPasscode(e.target.value)}
                      className="w-full rounded-lg border border-[#681C32]/25 px-3.5 py-2.5 text-sm focus:border-[#681C32] focus:outline-none"
                    />
                  </div>

                  {!claimed && (
                    <div className="space-y-1.5">
                      <label htmlFor="admin-pass-confirm" className="block text-xs font-medium text-[#292929]">
                        Confirm Password
                      </label>
                      <input
                        id="admin-pass-confirm"
                        type="password"
                        required
                        value={confirmPasscode}
                        onChange={(e) => setConfirmPasscode(e.target.value)}
                        className="w-full rounded-lg border border-[#681C32]/25 px-3.5 py-2.5 text-sm focus:border-[#681C32] focus:outline-none"
                      />
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={authBusy}
                    className="w-full rounded-lg bg-[#681C32] hover:bg-[#4E1324] disabled:opacity-60 text-[#FFF9F0] py-2.5 text-sm font-medium transition-colors cursor-pointer"
                  >
                    {authBusy ? 'Please wait...' : claimed ? 'Sign In' : 'Claim Admin Password'}
                  </button>
                </form>
              )}

              {claimed && envConfigured && (
                <p className="text-[11px] text-center text-[#5C534E]">
                  Protected by server-side environment passcode.
                </p>
              )}
            </div>
          ) : (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#681C32]/12">
                <div className="flex items-center gap-3">
                  <ShieldCheck className="h-6 w-6 text-[#681C32]" />
                  <div>
                    <h1 className="text-3xl font-semibold text-[#681C32] leading-tight">
                      Private Enquiry Records
                    </h1>
                    <p className="text-xs text-[#5C534E] tabular-nums">
                      {enquiries.length} stored {enquiries.length === 1 ? 'enquiry' : 'enquiries'} · Session held in memory only
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => void loadEnquiries(token)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#681C32]/20 bg-[#FFFFFF] text-xs font-medium text-[#292929] hover:border-[#681C32]/40 cursor-pointer"
                  >
                    <RefreshCw className="h-3.5 w-3.5" />
                    Refresh
                  </button>
                  {enquiries.length > 0 && (
                    <button
                      type="button"
                      onClick={handleExportCsv}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#681C32]/25 bg-[#FFFFFF] text-xs font-medium text-[#681C32] hover:bg-[#F5ECEE] cursor-pointer"
                    >
                      <Download className="h-3.5 w-3.5" />
                      Export CSV
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => void handleLogout()}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#681C32] text-xs font-medium text-[#FFF9F0] hover:bg-[#4E1324] cursor-pointer"
                  >
                    <LogOut className="h-3.5 w-3.5" />
                    Sign Out
                  </button>
                </div>
              </div>

              {listError && (
                <p role="alert" className="rounded-lg bg-[#FDF2F2] border border-[#B91C1C]/25 p-3 text-sm text-[#991B1B]">
                  {listError}
                </p>
              )}

              {loadingList ? (
                <p className="text-sm text-[#5C534E] py-10 text-center">Loading enquiries...</p>
              ) : enquiries.length === 0 ? (
                <div className="rounded-xl bg-[#FFFFFF] border border-[#C6A15B]/30 p-12 text-center space-y-2">
                  <p className="font-editorial text-2xl text-[#681C32]">No Enquiries Submitted Yet</p>
                  <p className="text-sm text-[#5C534E]">
                    New consultation submissions from the website form will appear securely here.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {enquiries.map((item) => (
                    <article
                      key={item.id}
                      className="rounded-xl bg-[#FFFFFF] border border-[#C6A15B]/30 p-5 sm:p-6 space-y-3"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#681C32]/10 pb-3">
                        <div>
                          <h2 className="text-xl font-semibold text-[#681C32]">{item.fullName}</h2>
                          <p className="text-xs text-[#5C534E] tabular-nums">
                            {item.referenceId} · {item.serviceRequired} · {item.currentCity} ·{' '}
                            {new Date(item.submittedAt).toLocaleString('en-IN')}
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <select
                            aria-label={`Status for ${item.fullName}`}
                            value={item.status}
                            onChange={(e) =>
                              void handleStatusChange(
                                item.id,
                                e.target.value as EnquiryRecord['status']
                              )
                            }
                            className="rounded-lg border border-[#681C32]/25 bg-[#FFF9F0] px-2.5 py-1.5 text-xs font-medium text-[#292929]"
                          >
                            {STATUS_OPTIONS.map((st) => (
                              <option key={st} value={st}>
                                {st}
                              </option>
                            ))}
                          </select>
                          <button
                            type="button"
                            onClick={() => void handleDelete(item.id)}
                            aria-label={`Delete enquiry from ${item.fullName}`}
                            className="p-1.5 rounded-lg text-[#5C534E] hover:text-[#991B1B] hover:bg-[#FDF2F2] transition-colors cursor-pointer"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm text-[#292929]">
                        <p>
                          <span className="text-xs text-[#5C534E] block">Phone</span>
                          {item.phone}
                        </p>
                        <p>
                          <span className="text-xs text-[#5C534E] block">Email</span>
                          {item.email || '—'}
                        </p>
                        <p>
                          <span className="text-xs text-[#5C534E] block">Preferred Date</span>
                          {item.preferredDate || '—'}
                        </p>
                      </div>

                      {item.message && (
                        <p className="text-sm text-[#5C534E] leading-relaxed bg-[#FFF9F0] rounded-lg p-3 border border-[#681C32]/8">
                          {item.message}
                        </p>
                      )}
                    </article>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
