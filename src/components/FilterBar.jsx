const STATUSES = ['All', 'Applied', 'Interview', 'Offer', 'Rejected'];

export default function FilterBar({ search, onSearch, statusFilter, onStatusFilter }) {
    return (
        <div className="flex flex-wrap gap-3 items-center">
            {/* Search */}
            <div className="relative flex-1 min-w-[200px]">
                <svg
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#555]"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 15.804 7.5 7.5 0 0015.803 15.803z"
                    />
                </svg>
                <input
                    type="text"
                    placeholder="Search company or role…"
                    value={search}
                    onChange={(e) => onSearch(e.target.value)}
                    className="w-full bg-[#121212] border border-[#1f1f1f] text-[#ffffff] placeholder-[#555] rounded px-3 py-2 pl-9 text-sm focus:border-[#3a3a3a]"
                />
            </div>

            {/* Status filter */}
            <select
                value={statusFilter}
                onChange={(e) => onStatusFilter(e.target.value)}
                className="bg-[#121212] border border-[#1f1f1f] text-[#a1a1a1] rounded px-3 py-2 text-sm focus:border-[#3a3a3a] cursor-pointer"
            >
                {STATUSES.map((s) => (
                    <option key={s} value={s}>
                        {s === 'All' ? 'All Statuses' : s}
                    </option>
                ))}
            </select>
        </div>
    );
}
