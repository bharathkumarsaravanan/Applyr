export function exportCSV(jobs) {
    if (!jobs.length) return;

    const headers = ['Company', 'Role', 'Date Applied', 'Status', 'Notes'];
    const rows = jobs.map((j) => [
        `"${(j.company || '').replace(/"/g, '""')}"`,
        `"${(j.role || '').replace(/"/g, '""')}"`,
        `"${j.dateApplied || ''}"`,
        `"${j.status || ''}"`,
        `"${(j.notes || '').replace(/"/g, '""')}"`,
    ]);

    const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `job-applications-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
}
