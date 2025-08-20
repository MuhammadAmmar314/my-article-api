import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="p-6 flex flex-col items-center justify-center min-h-[calc(100vh-120px)] gap-6">
      <h1 className="text-3xl font-bold">Welcome to My Blog</h1>
      <p className="text-gray-600 text-center max-w-md">
        Manage your posts easily. You can add, edit, and preview all articles.
      </p>

      <div className="flex gap-4">
        <button
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition-colors"
          onClick={() => navigate("/all")}
        >
          All Posts
        </button>
        <button
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition-colors"
          onClick={() => navigate("/add")}
        >
          Add New Post
        </button>
        <button
          className="bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-700 transition-colors"
          onClick={() => navigate("/preview")}
        >
          Preview
        </button>
      </div>
    </div>
  );
}
