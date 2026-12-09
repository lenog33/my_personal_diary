import { useState, useEffect } from "react";
import Header from "./components/Header";
import AddEntryModal from "./components/AddEntryModal";

const STORAGE_KEY = "diaryEntries";

const App = () => {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [entries, setEntries] = useState([]);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      setEntries(JSON.parse(stored));
    }
  }, []);

  const handleOpenModal = () => {
    setIsAddModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsAddModalOpen(false);
  };

  const handleAddEntry = (newEntry) => {
    const updatedEntries = [...entries, newEntry];
    setEntries(updatedEntries);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedEntries));
    setIsAddModalOpen(false);
  };

  return (
    <div className="min-h-screen bg-slate-100">
      <Header onAddClick={handleOpenModal} />
      <p className="p-6">Anzahl Einträge: {entries.length}</p>
      {isAddModalOpen && (
        <AddEntryModal
          onClose={handleCloseModal}
          onAddEntry={handleAddEntry}
          entries={entries}
        />
      )}
    </div>
  );
};

export default App;
