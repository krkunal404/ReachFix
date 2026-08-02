export default function ProgressDisplay({ sent, failed, invalid, duplicates, processed, total }) {
  const sentPct = (sent / total) * 100;
  const failedPct = (failed / total) * 100;
  const otherPct = ((invalid + duplicates) / total) * 100;

  return (
    <div>
      <div className="flex h-2 w-full overflow-hidden rounded-full bg-gray-100">
        <div className="bg-brand-500" style={{ width: `${sentPct}%` }} />
        <div className="bg-red-400" style={{ width: `${failedPct}%` }} />
        <div className="bg-orange-300" style={{ width: `${otherPct}%` }} />
      </div>
      <p className="mt-2 text-center text-xs text-gray-500">
        Processed {processed} of {total} contacts
      </p>
    </div>
  );
}
