import { formatDate } from "../utils/formatDate";

const EntryDetails = ({ entry }) => {
  return (
    <article>
      <img
        src={entry.imageUrl}
        alt={entry.title}
        className="mb-4 max-h-80 w-full rounded-lg object-cover"
      />
      <p className="text-sm text-slate-500">{formatDate(entry.date)}</p>
      <h2 className="mb-4 text-2xl font-bold text-slate-800">{entry.title}</h2>
      {/* whitespace-pre-wrap: Zeilenumbrüche aus der Textarea bleiben erhalten */}
      <p className="whitespace-pre-wrap text-slate-700">{entry.content}</p>
    </article>
  );
};

export default EntryDetails;
