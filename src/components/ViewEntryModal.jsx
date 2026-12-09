import Modal from "./Modal";
import EntryDetails from "./EntryDetails";

const ViewEntryModal = ({ entry, onClose }) => {
  return (
    <Modal onClose={onClose} maxWidth="max-w-2xl">
      <EntryDetails entry={entry} />
    </Modal>
  );
};

export default ViewEntryModal;
