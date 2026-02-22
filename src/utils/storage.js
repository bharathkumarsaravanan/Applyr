const KEY = 'jobs';

export function loadJobs() {
    try {
        const raw = localStorage.getItem(KEY);
        return raw ? JSON.parse(raw) : [];
    } catch {
        return [];
    }
}

export function saveJobs(jobs) {
    localStorage.setItem(KEY, JSON.stringify(jobs));
}
