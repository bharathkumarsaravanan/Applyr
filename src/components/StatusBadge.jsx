const STATUS_STYLES = {
    Offer: 'bg-[#1f1f1f] text-white border border-white font-semibold',
    Interview: 'bg-[#1a1a1a] text-[#c0c0c0] border border-[#555]',
    Applied: 'bg-[#1a1a1a] text-[#888] border border-[#2a2a2a]',
    Rejected: 'bg-[#111] text-[#444] border border-[#1f1f1f]',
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
