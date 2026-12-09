import { useEffect } from "react";

// Gemeinsamer Rahmen für alle Modals: dunkler Hintergrund + weiße Box.
// Was IN der Box steht, kommt über "children" von außen.
const Modal = ({ onClose, children, maxWidth = "max-w-md" }) => {
  // Schließen mit der Escape-Taste
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    // Cleanup: Listener wieder entfernen, wenn das Modal verschwindet
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  // Schließen bei Klick auf den dunklen Hintergrund (nicht auf die Box selbst)
  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div
      onClick={handleBackdropClick}
      className="fixed inset-0 flex items-center justify-center bg-black/50 p-4"
    >
      <div
        role="dialog"
        aria-modal="true"
        className={`max-h-[90vh] w-full ${maxWidth} overflow-y-auto rounded-xl bg-white p-6 shadow-xl`}
      >
        {children}

        <button
          onClick={onClose}
          className="mt-3 rounded-lg bg-slate-200 px-4 py-2 hover:bg-slate-300"
        >
          Schließen
        </button>
      </div>
    </div>
  );
};

export default Modal;
