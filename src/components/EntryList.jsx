import EntryCard from "./EntryCard";

const EntryList = ({ entries, onSelect }) => {
  // Leerer Zustand: Wenn es keine Einträge gibt, zeige einen Hinweis
  if (entries.length === 0) {
    return (
      <p className="p-6 text-center text-slate-500">
        Noch keine Einträge. Klick auf „Add Entry“, um loszulegen!
      </p>
    );
  }

  // Kopie sortieren (sort() verändert sonst den State), neueste zuerst
  const sortedEntries = [...entries].sort((a, b) =>
    b.date.localeCompare(a.date),
  );

  return (
    <div className="grid gap-6 p-6 sm:grid-cols-2 lg:grid-cols-3">
      {sortedEntries.map((entry) => (
        <EntryCard key={entry.id} entry={entry} onSelect={onSelect} />
      ))}
    </div>
  );
};

export default EntryList;
