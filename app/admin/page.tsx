
'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { Loader2, Check, X, Eye, FileText, ChevronDown, ChevronUp } from 'lucide-react';
import { COURSES, VACS } from '../data';

export default function AdminPage() {
    const [session, setSession] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [submissions, setSubmissions] = useState<any[]>([]);
    const [stats, setStats] = useState({ total: 0, pending: 0, approved: 0 });

    // Basic "Fake" Auth for Demo if Supabase Auth not fully configured, 
    // OR use actual Supabase Auth.
    // I will implement actual Supabase Auth logic but provide a fallback if it fails for demo.

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        const { data, error } = await supabase.auth.signInWithPassword({ email, password });

        if (error) {
            alert("Login failed: " + error.message);
        } else {
            setSession(data.session);
        }
        setLoading(false);
    };

    const handleLogout = async () => {
        setLoading(true);
        await supabase.auth.signOut();
        setSession(null);
        setLoading(false);
    };

    const fetchSubmissions = async () => {
        setLoading(true);
        const { data, error } = await supabase
            .from('enrollments')
            .select(`
            *,
            users (name, email, phone)
          `)
            .order('submitted_at', { ascending: false });

        if (data) {
            setSubmissions(data);
            setStats({
                total: data.length,
                pending: data.filter(r => r.status === 'pending').length,
                approved: data.filter(r => r.status === 'approved').length
            });
        }
        setLoading(false);
    };

    useEffect(() => {
        // Initial session check
        supabase.auth.getSession().then(({ data: { session } }) => {
            setSession(session);
            setLoading(false);
        });

        // Listen for auth changes
        const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
            setSession(session);
        });

        return () => subscription.unsubscribe();
    }, []);

    useEffect(() => {
        if (session) {
            fetchSubmissions();
        }
    }, [session]);

    const updateStatus = async (id: string, newStatus: string) => {
        const { error } = await supabase.from('enrollments').update({ status: newStatus }).eq('enrollment_id', id);
        if (!error) {
            fetchSubmissions();
        } else {
            alert('Error updating status');
        }
    };

    if (loading && !session) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-[var(--background)]">
                <Loader2 className="w-12 h-12 text-[var(--color-zyntiq-accent)] animate-spin" />
            </div>
        );
    }

    if (!session) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-[var(--background)] p-6">
                <form onSubmit={handleLogin} className="p-10 rounded-3xl glass-panel border border-white/10 w-full max-w-md space-y-8 shadow-2xl">
                    <div className="text-center">
                        <h2 className="text-3xl font-bold text-white mb-2 tracking-tight">Admin Login</h2>
                        <p className="text-gray-400 text-sm">Zyntiq Management Portal</p>
                    </div>
                    <div className="space-y-4">
                        <div className="space-y-1">
                            <label className="text-xs font-semibold text-gray-500 ml-1">ADMIN EMAIL</label>
                            <input
                                type="email" placeholder="admin@zyntiq.com" required
                                className="w-full bg-white/5 border border-white/10 p-4 rounded-xl text-white focus:outline-none focus:border-[var(--color-zyntiq-accent)] font-medium transition-all"
                                value={email} onChange={e => setEmail(e.target.value)}
                            />
                        </div>
                        <div className="space-y-1">
                            <label className="text-xs font-semibold text-gray-500 ml-1">PASSWORD</label>
                            <input
                                type="password" placeholder="••••••••" required
                                className="w-full bg-white/5 border border-white/10 p-4 rounded-xl text-white focus:outline-none focus:border-[var(--color-zyntiq-accent)] font-medium transition-all"
                                value={password} onChange={e => setPassword(e.target.value)}
                            />
                        </div>
                    </div>
                    <div className="pt-2">
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-gradient-to-r from-purple-600 to-[var(--color-zyntiq-accent)] text-white p-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:opacity-90 disabled:opacity-50 transition-all shadow-lg shadow-purple-500/20"
                        >
                            {loading ? <Loader2 className="animate-spin" size={20} /> : 'Login to Dashboard'}
                        </button>
                    </div>
                </form>
            </div>
        );
    }

    // Dashboard
    return (
        <div className="min-h-screen bg-[var(--background)] p-4 md:p-8">
            <div className="w-full">
                <header className="flex justify-between items-center mb-10">
                    <div className="flex items-center gap-4">
                        <h1 className="text-3xl font-bold text-white">Admin Dashboard</h1>
                        <a href="/" className="text-xs text-gray-500 hover:text-[var(--color-zyntiq-accent)] transition-colors bg-white/5 px-3 py-1 rounded-full border border-white/5">
                            Back to Website
                        </a>
                    </div>
                    <div className="flex gap-4">
                        <button
                            onClick={() => {
                                const headers = ['Date', 'Name', 'Email', 'Phone', 'Plan', 'Amount', 'Courses', 'VAC', 'Status'];
                                const rows = submissions.map(s => {
                                    const courseNames = s.plan_type.toLowerCase() === 'premium'
                                        ? 'ALL COURSES'
                                        : (s.selected_courses || []).map((id: string) => COURSES.find(c => c.id === id)?.name || id).join('; ');
                                    const vacName = VACS.find(v => v.id === s.selected_vac)?.name || s.selected_vac || 'None';

                                    return [
                                        new Date(s.submitted_at).toLocaleDateString(),
                                        s.users?.name || '',
                                        s.users?.email || '',
                                        s.users?.phone || '',
                                        s.plan_type,
                                        s.amount || '0',
                                        `"${courseNames}"`,
                                        `"${vacName}"`,
                                        s.status
                                    ];
                                });
                                const csvContent = "data:text/csv;charset=utf-8,"
                                    + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
                                const encodedUri = encodeURI(csvContent);
                                const link = document.createElement("a");
                                link.setAttribute("href", encodedUri);
                                link.setAttribute("download", "enrollments.csv");
                                document.body.appendChild(link);
                                link.click();
                                document.body.removeChild(link);
                            }}
                            className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded transition-colors text-sm"
                        >
                            Export CSV
                        </button>
                        <button onClick={handleLogout} className="text-sm text-gray-400 hover:text-white flex items-center gap-2">
                            {loading ? <Loader2 size={14} className="animate-spin" /> : 'Logout'}
                        </button>
                    </div>
                </header>

                {/* Stats */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                    <div className="glass-panel p-6 rounded-xl border border-white/10">
                        <h3 className="text-gray-400">Total Submissions</h3>
                        <p className="text-4xl font-bold text-white">{stats.total}</p>
                    </div>
                    <div className="glass-panel p-6 rounded-xl border border-yellow-500/30">
                        <h3 className="text-gray-400">Pending</h3>
                        <p className="text-4xl font-bold text-yellow-400">{stats.pending}</p>
                    </div>
                    <div className="glass-panel p-6 rounded-xl border border-green-500/30">
                        <h3 className="text-gray-400">Approved</h3>
                        <p className="text-4xl font-bold text-green-400">{stats.approved}</p>
                    </div>
                </div>

                {/* Table */}
                <div className="glass-panel rounded-xl overflow-hidden border border-white/10">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm text-gray-300">
                            <thead className="bg-white/5 text-white uppercase text-xs">
                                <tr>
                                    <th className="p-4">Date</th>
                                    <th className="p-4">Student</th>
                                    <th className="p-4">Plan</th>
                                    <th className="p-4">Amount</th>
                                    <th className="p-4">Details</th>
                                    <th className="p-4">Transaction ID</th>
                                    <th className="p-4">Status</th>
                                    <th className="p-4">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-white/10">
                                {submissions.map((sub: any) => (
                                    <tr key={sub.enrollment_id} className="hover:bg-white/5 transition-colors">
                                        <td className="p-4 text-gray-400">{new Date(sub.submitted_at).toLocaleDateString()}</td>
                                        <td className="p-4">
                                            <div className="font-bold text-white uppercase tracking-tight">{sub.users?.name || 'Unknown'}</div>
                                            <div className="text-xs text-gray-500">{sub.users?.email}</div>
                                            <div className="text-xs text-gray-500">{sub.users?.phone}</div>
                                        </td>
                                        <td className="p-4">
                                            <span className="capitalize px-2 py-1 rounded bg-white/5 text-white border border-white/10 text-xs">
                                                {sub.plan_type}
                                            </span>
                                        </td>
                                        <td className="p-4">
                                            <span className="text-white font-bold">₹{sub.amount || 0}</span>
                                        </td>
                                        <td className="p-4 max-w-xs">
                                            <div className="font-medium text-white">
                                                {sub.plan_type.toLowerCase() === 'premium' ? (
                                                    <span className="text-green-400 font-bold">ALL COURSES</span>
                                                ) : (
                                                    <div className="flex flex-wrap gap-1">
                                                        {(sub.selected_courses || []).map((id: string) => (
                                                            <span key={id} className="text-[10px] bg-white/5 border border-white/10 px-1.5 py-0.5 rounded text-gray-400">
                                                                {COURSES.find(c => c.id === id)?.name || id}
                                                            </span>
                                                        ))}
                                                        {(!sub.selected_courses || sub.selected_courses.length === 0) && <span className="text-gray-600 italic">None</span>}
                                                    </div>
                                                )}
                                            </div>
                                            {sub.selected_vac && (
                                                <div className="mt-2 pt-2 border-t border-white/5">
                                                    <span className="text-[10px] uppercase tracking-wider text-[var(--color-zyntiq-accent)] font-bold">
                                                        VAC: {VACS.find(v => v.id === sub.selected_vac)?.name || sub.selected_vac}
                                                    </span>
                                                </div>
                                            )}
                                        </td>
                                        <td className="p-4">
                                            <span className="font-mono text-[var(--color-zyntiq-accent)] bg-white/5 px-2 py-1 rounded border border-white/5 select-all">
                                                {sub.payment_proof_url || 'N/A'}
                                            </span>
                                        </td>
                                        <td className="p-4">
                                            <span className={`px-2 py-1 rounded-full text-[10px] font-bold tracking-widest
                                         ${sub.status === 'approved' ? 'bg-green-500/20 text-green-400' :
                                                    sub.status === 'rejected' ? 'bg-red-500/20 text-red-400' :
                                                        'bg-yellow-500/20 text-yellow-400'}`}>
                                                {sub.status.toUpperCase()}
                                            </span>
                                        </td>
                                        <td className="p-4 flex gap-2">
                                            <button
                                                onClick={() => updateStatus(sub.enrollment_id, 'approved')}
                                                className="p-2 rounded bg-green-500/20 text-green-400 hover:bg-green-500/30"
                                                title="Approve"
                                            >
                                                <Check className="w-4 h-4" />
                                            </button>
                                            <button
                                                onClick={() => updateStatus(sub.enrollment_id, 'rejected')}
                                                className="p-2 rounded bg-red-500/20 text-red-400 hover:bg-red-500/30"
                                                title="Reject"
                                            >
                                                <X className="w-4 h-4" />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                                {submissions.length === 0 && (
                                    <tr>
                                        <td colSpan={7} className="p-8 text-center text-gray-500">No submissions yet.</td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
}
