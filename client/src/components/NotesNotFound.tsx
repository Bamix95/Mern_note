import { NotebookIcon } from "lucide-react";
import { Link } from "react-router-dom";

const NotesNotFound = () => {
  return (
    <div className="h-[calc(100vh-64px)] w-full flex flex-col items-center justify-center text-gray-700">
      <NotebookIcon className="size-20 mb-2" />
      <p className="text-lg font-medium">No notes found</p>
      <p className="text-sm text-gray-500 mt-1">
        Ready to organize your thoughts? Create your first note to get started
        on your journey.
      </p>
      <Link
        to="/create"
        className="bg-orange-500 px-4 py-2.5 rounded-lg text-white tracking-tight mt-2 hover:bg-orange-600 
        transition duration-200"
      >
        Create Your First Note
      </Link>
    </div>
  );
};

export default NotesNotFound;
