import JobRow from './JobRow';

const COLS = ['Company', 'Role', 'Date Applied', 'Status', 'Actions'];

export default function JobTable({ jobs, onUpdate, onDelete }) {
    if (!jobs.length) {
        return (
            <div className="text-center py-16 space-y-2">
                <p className="text-sm text-[#555]">Your job search starts here</p>
                <p className="text-xs text-[#333]">
                    Track applications. Follow interviews. Stay organized.
                </p>
            </div>
        );
    }

    return (
        <div className="overflow-x-auto rounded border border-[#1f1f1f]">
            <table className="w-full border-collapse">
                <thead>
                    <tr className="border-b border-[#1f1f1f]">
                        {COLS.map((col) => (
                            <th
                                key={col}
                                className="px-4 py-3 text-left text-xs font-semibold text-[#555] uppercase tracking-wider"
                            >
                                {col}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {jobs.map((job) => (
                        <JobRow
                            key={job.id}
                            job={job}
                            onUpdate={onUpdate}
                            onDelete={onDelete}
                        />
                    ))}
                </tbody>
            </table>
        </div>
    );
}
