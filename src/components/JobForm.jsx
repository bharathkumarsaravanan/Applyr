import { useState } from 'react';

const STATUSES = ['Applied', 'Interview', 'Offer', 'Rejected'];
const today = () => new Date().toISOString().slice(0, 10);

const EMPTY = {
    company: '',
    role: '',
    dateApplied: today(),
    status: 'Applied',
    notes: '',
};

export default function JobForm({ onAdd }) {
    const [form, setForm] = useState(EMPTY);
    const [error, setError] = useState('');

    function handleChange(e) {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));
        if (error) setError('');
    }

    function handleSubmit(e) {
        e.preventDefault();
        if (!form.company.trim() || !form.role.trim()) {
            setError('Company and Role are required.');
            return;
        }
        onAdd({ ...form, company: form.company.trim(), role: form.role.trim() });
        setForm({ ...EMPTY, dateApplied: today() });
    }

    const inputCls =
        'w-full bg-[#0b0b0b] border border-[#1f1f1f] text-[#ffffff] placeholder-[#444] rounded px-3 py-2 text-sm focus:border-[#3a3a3a]';

    const labelCls = 'block text-xs font-medium text-[#a1a1a1] mb-1 uppercase tracking-wider';

    return (
        <form onSubmit={handleSubmit} noValidate>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {/* Company */}
                <div>
                    <label className={labelCls}>
                        Company <span className="text-[#555]">*</span>
                    </label>
                    <input
                        type="text"
                        name="company"
                        placeholder="e.g. Acme Corp"
                        value={form.company}
                        onChange={handleChange}
                        className={inputCls}
                        autoComplete="off"
                    />
                </div>

                {/* Role */}
                <div>
                    <label className={labelCls}>
                        Role <span className="text-[#555]">*</span>
                    </label>
                    <input
                        type="text"
                        name="role"
                        placeholder="e.g. Software Engineer"
                        value={form.role}
                        onChange={handleChange}
                        className={inputCls}
                        autoComplete="off"
                    />
                </div>

                {/* Date Applied */}
                <div>
                    <label className={labelCls}>Date Applied</label>
                    <input
                        type="date"
                        name="dateApplied"
                        value={form.dateApplied}
                        onChange={handleChange}
                        className={inputCls}
                    />
                </div>

                {/* Status */}
                <div>
                    <label className={labelCls}>Status</label>
                    <select
                        name="status"
                        value={form.status}
                        onChange={handleChange}
                        className={`${inputCls} cursor-pointer`}
                    >
                        {STATUSES.map((s) => (
                            <option key={s} value={s}>
                                {s}
                            </option>
                        ))}
                    </select>
                </div>

                {/* Notes */}
                <div className="sm:col-span-2">
                    <label className={labelCls}>Notes</label>
                    <input
                        type="text"
                        name="notes"
                        placeholder="Optional notes…"
                        value={form.notes}
                        onChange={handleChange}
                        className={inputCls}
                        autoComplete="off"
                    />
                </div>
            </div>

            {error && (
                <p className="mt-3 text-xs text-[#888] border border-[#2a2a2a] rounded px-3 py-2 bg-[#121212]">
                    {error}
                </p>
            )}

            <div className="mt-4 flex justify-end">
                <button
                    type="submit"
                    className="px-5 py-2 text-sm font-medium bg-white text-black rounded hover:bg-[#e0e0e0] transition-colors"
                >
                    Add Job
                </button>
            </div>
        </form>
    );
}
