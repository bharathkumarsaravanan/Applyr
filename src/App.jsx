import { useState, useMemo } from 'react';
import { useJobs } from './hooks/useJobs';
import JobForm from './components/JobForm';
import FilterBar from './components/FilterBar';
import JobTable from './components/JobTable';
import ExportButton from './components/ExportButton';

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
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-10">

        {/* Header */}
        <header className="space-y-1">
          <h1 className="text-2xl font-bold tracking-tight text-white">
            TrackMyJobs
          </h1>
          <p className="text-sm text-[#555]">Private Job Application Tracker</p>
          <p className="text-xs text-[#3a3a3a] pt-1">
            Works offline. No login. Your data stays with you.
          </p>
        </header>

        {/* Add Job Form */}
        <section>
          <div className="flex items-center gap-3 mb-4">
            <h2 className="text-xs font-semibold text-[#555] uppercase tracking-widest">
              Add Application
            </h2>
            <div className="flex-1 h-px bg-[#1f1f1f]" />
          </div>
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
          TrackMyJobs — all data stored locally in your browser
        </footer>
      </div>
    </div>
  );
}
