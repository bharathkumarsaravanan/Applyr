import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useJobs } from '../hooks/useJobs';
import JobForm from '../components/JobForm';
import FilterBar from '../components/FilterBar';
import JobTable from '../components/JobTable';
import ExportButton from '../components/ExportButton';

const STAT_STATUSES = ['Applied', 'Interview', 'Offer', 'Rejected'];

export default function TrackerApp() {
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
                <header className="flex items-start justify-between">
                    <div className="space-y-1">
                        <h1 className="text-2xl font-bold tracking-tight text-white">
                            TrackMyJobs
                        </h1>
                        <p className="text-sm text-[#555]">Private Job Application Tracker</p>
                        <p className="text-xs text-[#3a3a3a] pt-1">
                            Works offline. No login. Your data stays with you.
                        </p>
                    </div>
                    <Link
                        to="/"
                        className="text-xs text-[#555] hover:text-[#a1a1a1] transition-colors mt-1"
                    >
                        ← Back
                    </Link>
                </header>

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
    );
}
