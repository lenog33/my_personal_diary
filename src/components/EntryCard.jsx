const EntryCard = ({ entry }) => {
  return (
    <div className="overflow-hidden rounded-xl bg-white shadow-md transition hover:shadow-lg">
      <img
        src={entry.imageUrl}
        alt={entry.title}
        className="h-48 w-full object-cover"
      />
      <div className="p-4">
        <p className="text-sm text-slate-500">{entry.date}</p>
        <h3 className="text-lg font-semibold text-slate-800">{entry.title}</h3>
      </div>
    </div>
  );
};

export default EntryCard;
