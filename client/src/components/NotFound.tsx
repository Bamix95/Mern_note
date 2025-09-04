import { AlertCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div className="h-[calc(100vh-64px)]  bg-white flex items-center justify-center">
      <div className="text-center space-y-4">
        <AlertCircle size={64} className="text-gray-400 mx-auto" />
        <h2 className="text-2xl font-semibold text-gray-800">Note Not Found</h2>
        <p className="text-gray-600">
          The note you're looking for doesn't exist or has been deleted.
        </p>
        <button
          onClick={() => navigate("/")}
          className="px-6 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors"
        >
          Go Back to Notes
        </button>
      </div>
    </div>
  );
};

export default NotFound;
