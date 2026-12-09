import Modal from "./Modal";
import EntryForm from "./EntryForm";

const AddEntryModal = ({ onClose, onAddEntry, entries }) => {
  return (
    <Modal onClose={onClose}>
      <h2 className="mb-4 text-xl font-bold">Neuer Eintrag</h2>
      <EntryForm onAddEntry={onAddEntry} entries={entries} />
    </Modal>
  );
};

export default AddEntryModal;
