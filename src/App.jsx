import { useState, useMemo } from 'react';
import { useJobs } from './hooks/useJobs';
import JobForm from './components/JobForm';
import FilterBar from './components/FilterBar';
import JobTable from './components/JobTable';
import ExportButton from './components/ExportButton';

const STAT_STATUSES = ['Applied', 'Interview', 'Offer', 'Rejected'];

const FEATURES = [
  'Add applications in seconds',
  'Track Applied / Interview / Offer / Rejected',
  'Add notes per company',
  'Search and filter instantly',
  'Export CSV anytime',
  'Data stays on your device',
];

const WHY_COLS = [
  { title: 'No setup', desc: 'Open the page and start adding jobs immediately.' },
  { title: 'No accounts', desc: 'No email, password, or sign-up of any kind.' },
  { title: 'Works offline', desc: 'Everything runs in your browser — no internet needed.' },
];

export default function App() {
  const { jobs, addJob, updateJob, deleteJob } = useJobs();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim();
    return jobs.filter((j) => {
      const matchesSearch =
        !q ||
        j.company.toLowerCase().includes(q) ||
        j.role.toLowerCase().includes(q);
      const matchesStatus =
        statusFilter === 'All' || j.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [jobs, search, statusFilter]);

  return (
    <div className="min-h-screen bg-[#0b0b0b] text-white">

      {/* ── HERO ── */}
      <section className="border-b border-[#1f1f1f]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-24 text-center space-y-6">
          <p className="text-xs font-semibold text-[#555] uppercase tracking-widest">
            Private · Offline · No login
          </p>
          <h1 className="text-5xl sm:text-6xl font-bold tracking-tight text-white leading-tight">
            TrackMyJobs
          </h1>
          <p className="text-base text-[#a1a1a1]">Private Job Application Tracker</p>
          <p className="text-sm text-[#555] max-w-xl mx-auto leading-relaxed">
            Stop losing track of applications. TrackMyJobs helps you organize your
            job search in one clean place — works offline, no login, your data stays
            on your device.
          </p>
          <div className="pt-2">
            <a
              href="#app"
              className="inline-block px-6 py-2.5 text-sm font-medium bg-white text-black rounded hover:bg-[#e0e0e0] transition-colors"
            >
              Start Tracking
            </a>
          </div>
        </div>
      </section>

      {/* ── WHY ── */}
      <section className="border-b border-[#1f1f1f]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-20 space-y-10">
          <div className="space-y-3 max-w-2xl">
            <h2 className="text-xl font-semibold text-white">Why TrackMyJobs?</h2>
            <p className="text-sm text-[#555] leading-relaxed">
              Job hunting is already stressful. Spreadsheets make it worse.
              TrackMyJobs is built for one purpose only — helping you stay organized
              while applying to jobs.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {WHY_COLS.map((col) => (
              <div
                key={col.title}
                className="bg-[#121212] border border-[#1f1f1f] rounded p-5 space-y-2"
              >
                <p className="text-sm font-semibold text-white">{col.title}</p>
                <p className="text-xs text-[#555] leading-relaxed">{col.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section className="border-b border-[#1f1f1f]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-20 space-y-8">
          <h2 className="text-xl font-semibold text-white">Everything you need</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-3">
            {FEATURES.map((f) => (
              <div key={f} className="flex items-start gap-3">
                <span className="text-[#555] mt-px text-xs">✓</span>
                <span className="text-sm text-[#a1a1a1]">{f}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="border-b border-[#1f1f1f]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-16 text-center space-y-4">
          <p className="text-base text-[#a1a1a1]">Start tracking your job applications now.</p>
          <a
            href="#app"
            className="inline-block px-5 py-2 text-sm font-medium text-[#a1a1a1] border border-[#2a2a2a] rounded hover:border-[#3a3a3a] hover:text-white transition-colors"
          >
            Open Tracker ↓
          </a>
        </div>
      </section>

      {/* ── EXISTING APP ── */}
      <div id="app">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-10">

          {/* Add Job Form */}
          <section>
            <div className="flex items-center gap-3 mb-4">
              <h2 className="text-xs font-semibold text-[#555] uppercase tracking-widest">
                Add Application
              </h2>
              <div className="flex-1 h-px bg-[#1f1f1f]" />
            </div>
            <p className="text-xs text-[#3a3a3a] mb-3">
              Add your first job application to start tracking your progress.
            </p>
            <div className="bg-[#121212] border border-[#1f1f1f] rounded p-5">
              <JobForm onAdd={addJob} />
            </div>
          </section>

          {/* Filters + Table */}
          <section>
            <div className="flex items-center gap-3 mb-4">
              <h2 className="text-xs font-semibold text-[#555] uppercase tracking-widest">
                Applications
              </h2>
              <span className="text-xs text-[#333]">
                {filtered.length} / {jobs.length}
              </span>
              <div className="flex-1 h-px bg-[#1f1f1f]" />
              <ExportButton jobs={jobs} />
            </div>

            {/* Stats Summary Bar */}
            <div className="grid grid-cols-4 gap-3 mb-6">
              {STAT_STATUSES.map((s) => (
                <div
                  key={s}
                  className="bg-[#121212] border border-[#1f1f1f] rounded px-4 py-3"
                >
                  <div className="text-xl font-semibold text-white tabular-nums">
                    {jobs.filter((j) => j.status === s).length}
                  </div>
                  <div className="text-xs text-[#555] mt-0.5">{s}</div>
                </div>
              ))}
            </div>

            <div className="space-y-4">
              <FilterBar
                search={search}
                onSearch={setSearch}
                statusFilter={statusFilter}
                onStatusFilter={setStatusFilter}
              />
              <JobTable jobs={filtered} onUpdate={updateJob} onDelete={deleteJob} />
            </div>
          </section>

          {/* Footer */}
          <footer className="text-center text-xs text-[#2a2a2a] pb-4">
            TrackMyJobs — All data stored locally in your browser.
          </footer>

        </div>
      </div>

    </div>
  );
}
