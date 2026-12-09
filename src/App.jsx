import { useState } from "react";
import Header from "./components/Header";
import AddEntryModal from "./components/AddEntryModal";

const App = () => {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const handleOpenModal = () => {
    setIsAddModalOpen(true);
  };
  const handleCloseModal = () => {
    setIsAddModalOpen(false);
  };
  return (
    <div className="min-h-screen bg-slate-100">
      <Header onAddClick={handleOpenModal} />
      {isAddModalOpen && <AddEntryModal onClose={handleCloseModal} />}
    </div>
  );
};

export default App;
