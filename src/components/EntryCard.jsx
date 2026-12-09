import { formatDate } from "../utils/formatDate";

const EntryCard = ({ entry, onSelect }) => {
  return (
    // <button> statt <div>: klickbar UND per Tastatur (Tab + Enter) bedienbar
    <button
      type="button"
      onClick={() => onSelect(entry)}
      className="overflow-hidden rounded-xl bg-white text-left shadow-md transition hover:-translate-y-1 hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
    >
      <img
        src={entry.imageUrl}
        alt={entry.title}
        className="h-48 w-full object-cover"
      />
      <div className="p-4">
        <p className="text-sm text-slate-500">{formatDate(entry.date)}</p>
        <h3 className="text-lg font-semibold text-slate-800">{entry.title}</h3>
      </div>
    </button>
  );
};

export default EntryCard;
