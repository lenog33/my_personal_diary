const AddEntryModal = ({ onClose }) => {
  return (
    // 1. Der dunkle Hintergrund über dem ganzen Bildschirm
    <div className="fixed inset-0 flex items-center justify-center bg-black/50">
      {/* 2. Die weiße Box in der Mitte */}
      <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl">
        <h2 className="mb-4 text-xl font-bold">Neuer Eintrag</h2>

        <p className="mb-4 text-slate-600">
          Hier kommt später das Formular hin.
        </p>

        {/* 3. Schließen-Button */}
        <button
          onClick={onClose}
          className="rounded-lg bg-slate-200 px-4 py-2 hover:bg-slate-300"
        >
          Schließen
        </button>
      </div>
    </div>
  );
};

export default AddEntryModal;
