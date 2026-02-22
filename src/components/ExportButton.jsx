import { exportCSV } from '../utils/exportCSV';

export default function ExportButton({ jobs }) {
    return (
        <button
            onClick={() => exportCSV(jobs)}
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-[#a1a1a1] border border-[#2a2a2a] rounded hover:border-[#3a3a3a] hover:text-white transition-colors"
            title="Export all job applications as CSV"
        >
            <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
            >
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3"
                />
            </svg>
            Export Applications
        </button>
    );
}
