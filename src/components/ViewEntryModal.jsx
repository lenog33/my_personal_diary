import EntryDetails from "./EntryDetails";

const ViewEntryModal = ({ entry, onClose }) => {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/50 p-4">
      {/* max-h + overflow-y-auto: lange Einträge sind innerhalb der Box scrollbar */}
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl bg-white p-6 shadow-xl">
        <EntryDetails entry={entry} />

        <button
          onClick={onClose}
          className="mt-6 rounded-lg bg-slate-200 px-4 py-2 hover:bg-slate-300"
        >
          Schließen
        </button>
      </div>
    </div>
  );
};

export default ViewEntryModal;
