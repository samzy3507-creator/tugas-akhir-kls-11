export default function StatusBadge({ status }) {
  const tone = status === 'Selesai' ? 'done' : status === 'Sedang dibaca' ? 'reading' : 'want'
  return <span className={`status-badge ${tone}`}>{status}</span>
}
