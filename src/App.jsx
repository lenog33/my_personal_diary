import { useState, useEffect } from "react";
import Header from "./components/Header";
import AddEntryModal from "./components/AddEntryModal";
import EntryList from "./components/EntryList";
import ViewEntryModal from "./components/ViewEntryModal";

const STORAGE_KEY = "diaryEntries";

const App = () => {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [entries, setEntries] = useState([]);
  const [selectedEntry, setSelectedEntry] = useState(null);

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

  const handleSelectEntry = (entry) => {
    setSelectedEntry(entry);
  };

  const handleCloseViewModal = () => {
    setSelectedEntry(null);
  };

  return (
    <div className="min-h-screen bg-slate-100">
      <Header onAddClick={handleOpenModal} />
      <EntryList entries={entries} onSelect={handleSelectEntry} />
      {isAddModalOpen && (
        <AddEntryModal
          onClose={handleCloseModal}
          onAddEntry={handleAddEntry}
          entries={entries}
        />
      )}
      {selectedEntry && (
        <ViewEntryModal entry={selectedEntry} onClose={handleCloseViewModal} />
      )}
    </div>
  );
};

export default App;
