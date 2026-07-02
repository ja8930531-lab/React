import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="text-center">
      <h1 className="text-6xl font-bold text-red-500 mb-4">
        404
      </h1>

      <p className="text-gray-600 mb-6">
        Page not found.
      </p>

      <Link to="/" className="bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600">
        Go Home
      </Link>
    </div>
  );
}

export default NotFound;