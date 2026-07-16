"use client";

import { useEffect, useState, useCallback } from "react";
import {
  LayoutDashboard,
  Inbox,
  Users,
  GitBranch,
  Send,
  Trash2,
  Check,
  X,
  ExternalLink,
  Loader2,
  Lock,
} from "lucide-react";
import { cn } from "@/lib/utils";

type Tab = "overview" | "submissions" | "subscribers" | "changelog" | "notify";

type Submission = {
  id: string;
  name: string;
  contact: string;
  projectType: string | null;
  projectCondition: string | null;
  mainNeed: string | null;
  features: string | null;
  budget: string | null;
  timeline: string | null;
  reference: string | null;
  notes: string | null;
  status: string;
  createdAt: string;
};

type Subscriber = {
  id: string;
  email: string;
  confirmed: boolean;
  createdAt: string;
};

type ChangelogEntry = {
  id: string;
  date: string;
  version: string;
  title: string;
  type: string;
  notified: boolean;
};

const ADMIN_TOKEN_DEFAULT = "arya-admin-2026";

export default function AdminPage() {
  const [authed, setAuthed] = useState(false);
  const [token, setToken] = useState("");
  const [tab, setTab] = useState<Tab>("overview");
  const [loading, setLoading] = useState(false);

  // Auth: store token in localStorage
  useEffect(() => {
    const stored = localStorage.getItem("arya-admin-token");
    if (stored) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setToken(stored);
      setAuthed(true);
    }
  }, []);

  function login() {
    if (!token.trim()) return;
    localStorage.setItem("arya-admin-token", token);
    setAuthed(true);
  }

  function logout() {
    localStorage.removeItem("arya-admin-token");
    setToken("");
    setAuthed(false);
  }

  if (!authed) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[var(--cream)] p-4">
        <div className="w-full max-w-md bg-[var(--surface)] nb-border-4 nb-shadow-lg p-6 sm:p-8">
          <div className="mb-6 flex items-center gap-3">
            <span className="grid h-12 w-12 place-items-center bg-ink text-cream nb-border-2">
              <Lock className="h-6 w-6" aria-hidden />
            </span>
            <div>
              <h1 className="font-display text-xl font-black uppercase tracking-tight">
                Admin Login
              </h1>
              <p className="font-mono-label text-[10px] font-bold uppercase tracking-wider text-ink/60">
                ARYA Dashboard · CMS
              </p>
            </div>
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              login();
            }}
            className="space-y-3"
          >
            <label className="block font-mono-label text-xs font-bold uppercase tracking-wider text-ink/70">
              Admin Token
            </label>
            <input
              type="password"
              value={token}
              onChange={(e) => setToken(e.target.value)}
              placeholder="Masukkan admin token"
              className="h-12 w-full bg-cream px-3 font-mono-label text-sm nb-border-2 nb-shadow-sm focus:nb-shadow focus:-translate-x-0.5 focus:-translate-y-0.5"
              autoFocus
            />
            <p className="font-mono-label text-[10px] text-ink/50">
              Default token: {ADMIN_TOKEN_DEFAULT} (ubah via env ADMIN_TOKEN)
            </p>
            <button
              type="submit"
              className="w-full bg-ink px-4 py-3 font-display text-sm font-bold uppercase tracking-wide text-cream nb-border-2 nb-shadow nb-pressable-sm"
            >
              Masuk
            </button>
          </form>
          <a
            href="/"
            className="mt-4 block text-center font-mono-label text-xs font-bold uppercase tracking-wider text-ink/60 hover:text-ink"
          >
            ← Kembali ke beranda
          </a>
        </div>
      </div>
    );
  }

  const tabs: { key: Tab; label: string; icon: typeof LayoutDashboard }[] = [
    { key: "overview", label: "Overview", icon: LayoutDashboard },
    { key: "submissions", label: "Submissions", icon: Inbox },
    { key: "subscribers", label: "Subscribers", icon: Users },
    { key: "changelog", label: "Changelog", icon: GitBranch },
    { key: "notify", label: "Notify", icon: Send },
  ];

  return (
    <div className="min-h-screen bg-[var(--cream)]">
      {/* Header */}
      <header
        className="sticky top-0 z-50 bg-ink text-cream"
        style={{ borderBottom: "3px solid var(--ink)" }}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <span className="grid h-9 w-9 place-items-center bg-[var(--coral)] text-ink nb-border-2 font-display text-lg font-black">
              A
            </span>
            <div>
              <h1 className="font-display text-lg font-black uppercase tracking-tight">
                ARYA Admin
              </h1>
              <p className="font-mono-label text-[9px] font-bold uppercase tracking-wider text-cream/60">
                Dashboard · CMS
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <a
              href="/"
              className="font-mono-label text-xs font-bold uppercase tracking-wider text-cream/70 hover:text-[var(--yellow)]"
            >
              Lihat situs ↗
            </a>
            <button
              type="button"
              onClick={logout}
              className="bg-cream px-3 py-2 font-mono-label text-xs font-bold uppercase tracking-wider text-ink nb-border-2 nb-pressable-sm"
            >
              Keluar
            </button>
          </div>
        </div>
      </header>

      {/* Tabs */}
      <nav className="sticky top-16 z-40 bg-[var(--surface)]" style={{ borderBottom: "2px solid var(--ink)" }}>
        <div className="mx-auto flex max-w-7xl items-center gap-1 overflow-x-auto px-4 sm:px-6 lg:px-8">
          {tabs.map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.key}
                type="button"
                onClick={() => setTab(t.key)}
                className={cn(
                  "flex shrink-0 items-center gap-2 border-b-4 px-4 py-3 font-display text-sm font-bold uppercase tracking-wide transition-colors",
                  tab === t.key
                    ? "border-[var(--cobalt)] text-ink"
                    : "border-transparent text-ink/50 hover:text-ink"
                )}
              >
                <Icon className="h-4 w-4" aria-hidden />
                {t.label}
              </button>
            );
          })}
        </div>
      </nav>

      {/* Content */}
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {tab === "overview" && <OverviewTab token={token} setTab={setTab} />}
        {tab === "submissions" && <SubmissionsTab token={token} />}
        {tab === "subscribers" && <SubscribersTab token={token} />}
        {tab === "changelog" && <ChangelogTab token={token} />}
        {tab === "notify" && <NotifyTab token={token} />}
      </main>
    </div>
  );
}

/* ---------------- Overview Tab ---------------- */
function OverviewTab({ token, setTab }: { token: string; setTab: (t: Tab) => void }) {
  const [stats, setStats] = useState({ submissions: 0, newSubmissions: 0, subscribers: 0, changelog: 0 });
  const [loading, setLoading] = useState(true);

  const fetchStats = useCallback(async () => {
    setLoading(true);
    try {
      const headers = { "x-admin-token": token };
      const [subRes, subNewRes, subsRes, clRes] = await Promise.all([
        fetch("/api/admin/submissions", { headers }),
        fetch("/api/admin/submissions?status=new", { headers }),
        fetch("/api/admin/subscribers", { headers }),
        fetch("/api/admin/changelog"),
      ]);
      const [subData, subNewData, subsData, clData] = await Promise.all([
        subRes.json(), subNewRes.json(), subsRes.json(), clRes.json(),
      ]);
      setStats({
        submissions: subData.submissions?.length || 0,
        newSubmissions: subNewData.submissions?.length || 0,
        subscribers: subsData.subscribers?.length || 0,
        changelog: clData.entries?.length || 0,
      });
    } catch {
      /* ignore */
    }
    setLoading(false);
  }, [token]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/exhaustive-deps
    fetchStats();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fetchStats]);

  if (loading) return <LoadingSpinner />;

  const cards = [
    { label: "Total Submissions", value: stats.submissions, accent: "var(--cobalt)", tab: "submissions" as Tab },
    { label: "New (unread)", value: stats.newSubmissions, accent: "var(--coral)", tab: "submissions" as Tab },
    { label: "Subscribers", value: stats.subscribers, accent: "var(--teal)", tab: "subscribers" as Tab },
    { label: "Changelog Entries", value: stats.changelog, accent: "var(--yellow)", tab: "changelog" as Tab },
  ];

  return (
    <div>
      <h2 className="mb-6 font-display text-2xl font-black uppercase tracking-tight">Overview</h2>
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {cards.map((c) => (
          <button
            key={c.label}
            type="button"
            onClick={() => setTab(c.tab)}
            className="bg-[var(--surface)] nb-border-4 nb-shadow-lg p-5 text-left nb-pressable-sm"
          >
            <div className="mb-2 h-2 w-full" style={{ background: c.accent }} />
            <p className="font-display text-4xl font-black leading-none text-ink">{c.value}</p>
            <p className="mt-2 font-mono-label text-[10px] font-bold uppercase tracking-wider text-ink/60">
              {c.label}
            </p>
          </button>
        ))}
      </div>

      <div className="mt-8 bg-[var(--surface)] nb-border-2 nb-shadow-sm p-5">
        <h3 className="mb-3 font-display text-sm font-black uppercase tracking-tight">Cara kerja</h3>
        <ol className="space-y-2 text-sm text-ink/80">
          <li><span className="font-mono-label font-bold text-[var(--cobalt)]">01</span> Calon klien isi form di halaman utama → submission tersimpan di DB.</li>
          <li><span className="font-mono-label font-bold text-[var(--cobalt)]">02</span> Cek tab <span className="font-bold">Submissions</span> untuk melihat semua brief masuk.</li>
          <li><span className="font-mono-label font-bold text-[var(--cobalt)]">03</span> Tambah changelog baru di tab <span className="font-bold">Changelog</span> saat ada update.</li>
          <li><span className="font-mono-label font-bold text-[var(--cobalt)]">04</span> Kirim notif ke subscriber via tab <span className="font-bold">Notify</span> (generate mailto BCC).</li>
        </ol>
      </div>
    </div>
  );
}

/* ---------------- Submissions Tab ---------------- */
function SubmissionsTab({ token }: { token: string }) {
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<string>("all");
  const [selected, setSelected] = useState<Submission | null>(null);

  const fetchSubmissions = useCallback(async () => {
    setLoading(true);
    try {
      const url = filter !== "all" ? `/api/admin/submissions?status=${filter}` : "/api/admin/submissions";
      const res = await fetch(url, { headers: { "x-admin-token": token } });
      const data = await res.json();
      setSubmissions(data.submissions || []);
    } catch {
      /* ignore */
    }
    setLoading(false);
  }, [token, filter]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/exhaustive-deps
    fetchSubmissions();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fetchSubmissions]);

  async function updateStatus(id: string, status: string) {
    await fetch(`/api/admin/submissions/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json", "x-admin-token": token },
      body: JSON.stringify({ status }),
    });
    fetchSubmissions();
    if (selected?.id === id) {
      setSelected({ ...selected, status });
    }
  }

  async function deleteSubmission(id: string) {
    if (!confirm("Hapus submission ini?")) return;
    await fetch(`/api/admin/submissions/${id}`, {
      method: "DELETE",
      headers: { "x-admin-token": token },
    });
    if (selected?.id === id) setSelected(null);
    fetchSubmissions();
  }

  const filters = ["all", "new", "read", "contacted", "archived"];

  if (loading) return <LoadingSpinner />;

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <h2 className="font-display text-2xl font-black uppercase tracking-tight">
          Submissions ({submissions.length})
        </h2>
        <div className="flex flex-wrap gap-2">
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={cn(
                "px-3 py-1.5 font-mono-label text-[10px] font-bold uppercase tracking-wider nb-border-2",
                filter === f ? "bg-ink text-cream" : "bg-cream text-ink"
              )}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {submissions.length === 0 ? (
        <EmptyState label="Belum ada submission." />
      ) : (
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1fr_400px]">
          {/* List */}
          <div className="space-y-2">
            {submissions.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => {
                  setSelected(s);
                  if (s.status === "new") updateStatus(s.id, "read");
                }}
                className={cn(
                  "w-full bg-[var(--surface)] nb-border-2 p-4 text-left nb-pressable-sm",
                  selected?.id === s.id && "nb-shadow"
                )}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-sm font-bold uppercase text-ink">{s.name}</span>
                  <StatusBadge status={s.status} />
                </div>
                <p className="mt-1 font-mono-label text-[10px] text-ink/60">{s.contact}</p>
                <p className="mt-1 text-xs text-ink/70 line-clamp-1">{s.mainNeed || s.projectType || "—"}</p>
                <p className="mt-1 font-mono-label text-[9px] text-ink/40">
                  {new Date(s.createdAt).toLocaleString("id-ID")}
                </p>
              </button>
            ))}
          </div>

          {/* Detail */}
          {selected ? (
            <div className="sticky top-32 h-fit bg-[var(--surface)] nb-border-4 nb-shadow-lg p-5">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="font-display text-lg font-black uppercase">Detail</h3>
                <StatusBadge status={selected.status} />
              </div>
              <dl className="space-y-3 text-sm">
                <Field label="Nama" value={selected.name} />
                <Field label="Kontak" value={selected.contact} />
                <Field label="Jenis Proyek" value={selected.projectType} />
                <Field label="Kondisi" value={selected.projectCondition} />
                <Field label="Kebutuhan Utama" value={selected.mainNeed} />
                <Field label="Fitur" value={selected.features} />
                <Field label="Anggaran" value={selected.budget} />
                <Field label="Timeline" value={selected.timeline} />
                <Field label="Referensi" value={selected.reference} />
                <Field label="Catatan" value={selected.notes} />
                <Field label="Dikirim" value={new Date(selected.createdAt).toLocaleString("id-ID")} />
              </dl>
              <div className="mt-5 flex flex-wrap gap-2">
                <button type="button" onClick={() => updateStatus(selected.id, "contacted")} className="bg-[var(--teal)] px-3 py-2 font-mono-label text-[10px] font-bold uppercase nb-border-2 nb-pressable-sm">
                  <Check className="inline h-3 w-3" /> Contacted
                </button>
                <button type="button" onClick={() => updateStatus(selected.id, "archived")} className="bg-[var(--yellow)] px-3 py-2 font-mono-label text-[10px] font-bold uppercase nb-border-2 nb-pressable-sm">
                  Archive
                </button>
                <button type="button" onClick={() => deleteSubmission(selected.id)} className="bg-[var(--coral)] px-3 py-2 font-mono-label text-[10px] font-bold uppercase nb-border-2 nb-pressable-sm">
                  <Trash2 className="inline h-3 w-3" /> Hapus
                </button>
              </div>
              <a
                href={`https://wa.me/${selected.contact.replace(/[^0-9]/g, "").replace(/^0/, "62")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 block bg-ink px-3 py-2.5 text-center font-display text-xs font-bold uppercase text-cream nb-border-2 nb-pressable-sm"
              >
                Chat via WhatsApp <ExternalLink className="inline h-3 w-3" />
              </a>
            </div>
          ) : (
            <div className="hidden lg:block">
              <EmptyState label="Pilih submission untuk lihat detail." />
            </div>
          )}
        </div>
      )}
    </div>
  );
}

/* ---------------- Subscribers Tab ---------------- */
function SubscribersTab({ token }: { token: string }) {
  const [subscribers, setSubscribers] = useState<Subscriber[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchSubscribers = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/subscribers", { headers: { "x-admin-token": token } });
      const data = await res.json();
      setSubscribers(data.subscribers || []);
    } catch {
      /* ignore */
    }
    setLoading(false);
  }, [token]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/exhaustive-deps
    fetchSubscribers();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fetchSubscribers]);

  if (loading) return <LoadingSpinner />;

  return (
    <div>
      <h2 className="mb-6 font-display text-2xl font-black uppercase tracking-tight">
        Subscribers ({subscribers.length})
      </h2>
      {subscribers.length === 0 ? (
        <EmptyState label="Belum ada subscriber." />
      ) : (
        <div className="bg-[var(--surface)] nb-border-4 nb-shadow-lg overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-ink text-cream">
              <tr>
                <th className="p-3 text-left font-mono-label text-[10px] font-bold uppercase tracking-wider">Email</th>
                <th className="p-3 text-left font-mono-label text-[10px] font-bold uppercase tracking-wider">Status</th>
                <th className="p-3 text-left font-mono-label text-[10px] font-bold uppercase tracking-wider">Tanggal</th>
              </tr>
            </thead>
            <tbody>
              {subscribers.map((s, i) => (
                <tr key={s.id} className={cn(i % 2 === 1 && "bg-cream/40")} style={{ borderTop: "1px solid color-mix(in srgb, var(--ink) 10%, transparent)" }}>
                  <td className="p-3 font-semibold text-ink break-all">{s.email}</td>
                  <td className="p-3">
                    <StatusBadge status={s.confirmed ? "confirmed" : "pending"} />
                  </td>
                  <td className="p-3 font-mono-label text-[10px] text-ink/60">
                    {new Date(s.createdAt).toLocaleDateString("id-ID")}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

/* ---------------- Changelog Tab ---------------- */
function ChangelogTab({ token }: { token: string }) {
  const [entries, setEntries] = useState<ChangelogEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ date: new Date().toISOString().slice(0, 10), version: "", title: "", type: "feature" });
  const [submitting, setSubmitting] = useState(false);

  const fetchEntries = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/changelog");
      const data = await res.json();
      setEntries(data.entries || []);
    } catch {
      /* ignore */
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/exhaustive-deps
    fetchEntries();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fetchEntries]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.date || !form.version || !form.title) return;
    setSubmitting(true);
    try {
      const res = await fetch("/api/admin/changelog", {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-admin-token": token },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (data.ok) {
        setForm({ date: new Date().toISOString().slice(0, 10), version: "", title: "", type: "feature" });
        fetchEntries();
      }
    } catch {
      /* ignore */
    }
    setSubmitting(false);
  }

  if (loading) return <LoadingSpinner />;

  return (
    <div>
      <h2 className="mb-6 font-display text-2xl font-black uppercase tracking-tight">Changelog</h2>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_400px]">
        {/* List */}
        <div className="space-y-2">
          {entries.length === 0 ? (
            <EmptyState label="Belum ada changelog entry." />
          ) : (
            entries.map((e) => (
              <div key={e.id} className="bg-[var(--surface)] nb-border-2 p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono-label text-xs font-bold text-ink/60">{e.version}</span>
                  <StatusBadge status={e.type} />
                </div>
                <p className="mt-1 font-display text-sm font-bold text-ink">{e.title}</p>
                <p className="mt-1 font-mono-label text-[10px] text-ink/50">
                  {new Date(e.date).toLocaleDateString("id-ID")}
                  {e.notified && " · ✉ Notified"}
                </p>
              </div>
            ))
          )}
        </div>

        {/* Add form */}
        <form onSubmit={handleSubmit} className="sticky top-32 h-fit bg-[var(--surface)] nb-border-4 nb-shadow-lg p-5 space-y-3">
          <h3 className="font-display text-sm font-black uppercase tracking-tight">Tambah Entry Baru</h3>
          <div>
            <label className="block font-mono-label text-[10px] font-bold uppercase tracking-wider text-ink/60">Tanggal</label>
            <input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} className="h-10 w-full bg-cream px-3 font-mono-label text-sm nb-border-2" required />
          </div>
          <div>
            <label className="block font-mono-label text-[10px] font-bold uppercase tracking-wider text-ink/60">Versi</label>
            <input type="text" value={form.version} onChange={(e) => setForm({ ...form, version: e.target.value })} placeholder="v1.5" className="h-10 w-full bg-cream px-3 font-mono-label text-sm nb-border-2" required />
          </div>
          <div>
            <label className="block font-mono-label text-[10px] font-bold uppercase tracking-wider text-ink/60">Judul</label>
            <input type="text" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="Fitur baru, perbaikan, dll." className="h-10 w-full bg-cream px-3 font-sans text-sm nb-border-2" required />
          </div>
          <div>
            <label className="block font-mono-label text-[10px] font-bold uppercase tracking-wider text-ink/60">Tipe</label>
            <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })} className="h-10 w-full bg-cream px-3 font-mono-label text-sm nb-border-2">
              <option value="feature">Feature</option>
              <option value="fix">Fix</option>
              <option value="improve">Improve</option>
              <option value="note">Note</option>
            </select>
          </div>
          <button type="submit" disabled={submitting} className="w-full bg-ink px-4 py-3 font-display text-sm font-bold uppercase text-cream nb-border-2 nb-pressable-sm disabled:opacity-60">
            {submitting ? "Menyimpan..." : "Tambah"}
          </button>
          <p className="font-mono-label text-[9px] leading-relaxed text-ink/50">
            Entry baru muncul di halaman utama (jika fetch dari API diaktifkan). Untuk notif subscriber, gunakan tab Notify.
          </p>
        </form>
      </div>
    </div>
  );
}

/* ---------------- Notify Tab ---------------- */
function NotifyTab({ token }: { token: string }) {
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [result, setResult] = useState<{ mailtoLinks: string[]; subscriberCount: number; message: string } | null>(null);
  const [sending, setSending] = useState(false);

  async function handleSend(e: React.FormEvent) {
    e.preventDefault();
    if (!subject || !message) return;
    setSending(true);
    try {
      const res = await fetch("/api/admin/notify", {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-admin-token": token },
        body: JSON.stringify({ subject, message }),
      });
      const data = await res.json();
      setResult(data);
    } catch {
      /* ignore */
    }
    setSending(false);
  }

  return (
    <div>
      <h2 className="mb-6 font-display text-2xl font-black uppercase tracking-tight">Notify Subscribers</h2>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_400px]">
        <form onSubmit={handleSend} className="bg-[var(--surface)] nb-border-4 nb-shadow-lg p-5 space-y-3">
          <h3 className="font-display text-sm font-black uppercase tracking-tight">Buat Notifikasi</h3>
          <div>
            <label className="block font-mono-label text-[10px] font-bold uppercase tracking-wider text-ink/60">Subjek</label>
            <input type="text" value={subject} onChange={(e) => setSubject(e.target.value)} placeholder="Update baru: fitur X ditambahkan" className="h-10 w-full bg-cream px-3 font-sans text-sm nb-border-2" required />
          </div>
          <div>
            <label className="block font-mono-label text-[10px] font-bold uppercase tracking-wider text-ink/60">Pesan</label>
            <textarea value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Halo! Saya baru saja menambahkan..." rows={6} className="w-full bg-cream p-3 font-sans text-sm nb-border-2 resize-y" required />
          </div>
          <button type="submit" disabled={sending} className="w-full bg-ink px-4 py-3 font-display text-sm font-bold uppercase text-cream nb-border-2 nb-pressable-sm disabled:opacity-60">
            {sending ? "Menyiapkan..." : "Generate Email Links"}
          </button>
          <div className="bg-[var(--yellow)]/30 p-3 nb-border-2">
            <p className="text-xs leading-relaxed text-ink/80">
              <span className="font-mono-label font-bold uppercase">Cara kerja: </span>
              Sistem tidak mengirim email otomatis (butuh layanan email berbayar). Alih-alih, ini membuat link mailto BCC yang bisa kamu klik untuk mengirim via email client kamu (Gmail, Outlook, dll). Batch 50 subscriber per link.
            </p>
          </div>
        </form>

        {result && (
          <div className="bg-[var(--surface)] nb-border-4 nb-shadow-lg p-5">
            <h3 className="mb-3 font-display text-sm font-black uppercase tracking-tight">Hasil</h3>
            <p className="mb-3 text-sm text-ink/80">{result.message}</p>
            {result.mailtoLinks.length > 0 && (
              <div className="space-y-2">
                {result.mailtoLinks.map((link, i) => (
                  <a
                    key={i}
                    href={link}
                    className="block bg-[var(--teal)] p-3 font-mono-label text-xs font-bold uppercase nb-border-2 nb-pressable-sm"
                  >
                    <Send className="inline h-3 w-3" /> Batch {i + 1} ({Math.min(50, result.subscriberCount - i * 50)} emails)
                  </a>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

/* ---------------- Helpers ---------------- */
function LoadingSpinner() {
  return (
    <div className="flex items-center justify-center py-20">
      <Loader2 className="h-8 w-8 animate-spin text-ink/40" aria-hidden />
    </div>
  );
}

function EmptyState({ label }: { label: string }) {
  return (
    <div className="bg-[var(--surface)] nb-border-2 p-8 text-center">
      <p className="font-mono-label text-xs font-bold uppercase tracking-wider text-ink/50">{label}</p>
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const map: Record<string, string> = {
    new: "bg-[var(--coral)]",
    read: "bg-[var(--yellow)]",
    contacted: "bg-[var(--teal)]",
    archived: "bg-cream",
    confirmed: "bg-[var(--teal)]",
    pending: "bg-[var(--yellow)]",
    feature: "bg-[var(--teal)]",
    fix: "bg-[var(--coral)]",
    improve: "bg-[var(--yellow)]",
    note: "bg-[var(--cobalt)] text-white",
  };
  return (
    <span className={cn("inline-block px-2 py-0.5 font-mono-label text-[9px] font-bold uppercase tracking-wider nb-border-2", map[status] || "bg-cream")}>
      {status}
    </span>
  );
}

function Field({ label, value }: { label: string; value: string | null }) {
  if (!value) return null;
  return (
    <div>
      <dt className="font-mono-label text-[10px] font-bold uppercase tracking-wider text-ink/50">{label}</dt>
      <dd className="mt-0.5 text-sm text-ink">{value}</dd>
    </div>
  );
}
