const STATUS_STYLES = {
    Applied: 'bg-[#2a2a2a] text-[#a1a1a1] border border-[#3a3a3a]',
    Interview: 'bg-transparent text-white border border-white',
    Offer: 'bg-[#2a2a2a] text-white border border-[#555] font-semibold',
    Rejected: 'bg-[#1a1a1a] text-[#555] border border-[#2a2a2a]',
};

export default function StatusBadge({ status }) {
    const style = STATUS_STYLES[status] || STATUS_STYLES['Applied'];
    return (
        <span
            className={`inline-block px-2.5 py-0.5 rounded text-xs tracking-wide ${style}`}
        >
            {status}
        </span>
    );
}
