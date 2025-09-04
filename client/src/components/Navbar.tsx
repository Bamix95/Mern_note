import { PlusIcon } from "lucide-react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <header className="h-16 w-full border-b border-b-orange-200/50 flex items-center justify-center shadow-sm">
      <nav className="mx-auto max-w-6xl w-full px-4 flex items-center justify-between">
        <Link
          to={"/"}
          className="text-3xl text-orange-700 font-bold cursor-pointer tracking-tighter"
        >
          NoteApp
        </Link>
        <Link
          to={"/create"}
          className="flex items-center gap-2 bg-amber-600 px-3 py-2.5 rounded-4xl text-gray-50 text-sm
          hover:bg-amber-700 hover:shadow-sm transition-all duration-300 ease-in-out"
        >
          <PlusIcon size={18} />
          New Note
        </Link>
      </nav>
    </header>
  );
};

export default Navbar;
