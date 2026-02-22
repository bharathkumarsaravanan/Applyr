import { useState } from 'react';
import StatusBadge from './StatusBadge';

const STATUSES = ['Applied', 'Interview', 'Offer', 'Rejected'];

export default function JobRow({ job, onUpdate, onDelete }) {
    const [editing, setEditing] = useState(false);
    const [draft, setDraft] = useState(job);

    function handleChange(e) {
        const { name, value } = e.target;
        setDraft((prev) => ({ ...prev, [name]: value }));
    }

    function handleSave() {
        if (!draft.company.trim() || !draft.role.trim()) return;
        onUpdate(job.id, draft);
        setEditing(false);
    }

    function handleCancel() {
        setDraft(job);
        setEditing(false);
    }

    const cellCls = 'px-4 py-3 text-sm align-middle';
    const inputCls =
        'bg-[#0b0b0b] border border-[#2a2a2a] text-white rounded px-2 py-1 text-sm w-full focus:border-[#3a3a3a]';

    if (editing) {
        return (
            <tr className="border-b border-[#1f1f1f]">
                <td className={cellCls}>
                    <input name="company" value={draft.company} onChange={handleChange} className={inputCls} />
                </td>
                <td className={cellCls}>
                    <input name="role" value={draft.role} onChange={handleChange} className={inputCls} />
                </td>
                <td className={cellCls}>
                    <input type="date" name="dateApplied" value={draft.dateApplied} onChange={handleChange} className={inputCls} />
                </td>
                <td className={cellCls}>
                    <select name="status" value={draft.status} onChange={handleChange} className={`${inputCls} cursor-pointer`}>
                        {STATUSES.map((s) => (
                            <option key={s} value={s}>{s}</option>
                        ))}
                    </select>
                </td>
                <td className={`${cellCls} flex gap-2`}>
                    <button
                        onClick={handleSave}
                        className="px-3 py-1 text-xs font-medium bg-white text-black rounded hover:bg-[#e0e0e0] transition-colors"
                    >
                        Save
                    </button>
                    <button
                        onClick={handleCancel}
                        className="px-3 py-1 text-xs font-medium text-[#a1a1a1] border border-[#2a2a2a] rounded hover:text-white hover:border-[#3a3a3a] transition-colors"
                    >
                        Cancel
                    </button>
                </td>
            </tr>
        );
    }

    return (
        <tr className="border-b border-[#1f1f1f] hover:bg-[#121212] transition-colors group">
            <td className={`${cellCls} text-white font-medium`}>{job.company}</td>
            <td className={`${cellCls} text-[#a1a1a1]`}>{job.role}</td>
            <td className={`${cellCls} text-[#555] tabular-nums`}>{job.dateApplied}</td>
            <td className={cellCls}>
                <StatusBadge status={job.status} />
            </td>
            <td className={`${cellCls} flex gap-2`}>
                <button
                    onClick={() => setEditing(true)}
                    className="px-3 py-1 text-xs text-[#a1a1a1] border border-[#1f1f1f] rounded hover:text-white hover:border-[#3a3a3a] transition-colors"
                    title="Edit this entry"
                >
                    Edit
                </button>
                <button
                    onClick={() => onDelete(job.id)}
                    className="px-3 py-1 text-xs text-[#555] border border-[#1f1f1f] rounded hover:text-[#ff4444] hover:border-[#3a2a2a] transition-colors"
                    title="Delete this entry"
                >
                    Delete
                </button>
            </td>
        </tr>
    );
}
