const Header = ({ onAddClick }) => {
  return (
    <header className="flex items-center justify-between bg-slate-800 px-6 py-4 text-white shadow-md">
      <h1 className="text-2xl font-bold tracking-wide">My Personal Diary</h1>
      <button
        onClick={onAddClick}
        className="rounded-lg bg-amber-500 px-4 py-2 font-semibold text-slate-900 transition hover:bg-amber-400 active:scale-95"
      >
        Add Entry
      </button>
    </header>
  );
};

export default Header;
