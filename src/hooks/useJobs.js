import { useState, useEffect } from 'react';
import { loadJobs, saveJobs } from '../utils/storage';

export function useJobs() {
    const [jobs, setJobs] = useState(() => loadJobs());

    useEffect(() => {
        saveJobs(jobs);
    }, [jobs]);

    function addJob(job) {
        const newJob = { ...job, id: crypto.randomUUID() };
        setJobs((prev) => [newJob, ...prev]);
    }

    function updateJob(id, updatedFields) {
        setJobs((prev) =>
            prev.map((j) => (j.id === id ? { ...j, ...updatedFields } : j))
        );
    }

    function deleteJob(id) {
        setJobs((prev) => prev.filter((j) => j.id !== id));
    }

    return { jobs, addJob, updateJob, deleteJob };
}
