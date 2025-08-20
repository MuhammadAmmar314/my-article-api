import { useEffect, useState } from "react";
import api from "../api";

export default function Preview() {
  const [posts, setPosts] = useState([]);
  const [page, setPage] = useState(0); // default halaman 0
  const [totalPages, setTotalPages] = useState(0);
  const [loading, setLoading] = useState(false);
  const limit = 2; // jumlah artikel per page

  const fetchPosts = async () => {
    setLoading(true);
    try {
      const offset = (Number(page) || 0) * limit; // pastikan offset valid
      const res = await api.get(`/article/${limit}/${offset}?status=publish`);
      console.log(res.data.posts)
      // set posts dan total pages, fallback default jika undefined
      setPosts(res.data.posts || []);
      setTotalPages(Math.ceil((res.data.total || 0) / limit));
    } catch (err) {
      console.error("Failed to fetch published posts", err);
      setPosts([]);
      setTotalPages(0);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, [page]);

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">Published Articles</h1>

      {loading ? (
        <p>Loading...</p>
      ) : posts.length === 0 ? (
        <p>No published articles found.</p>
      ) : (
        <div className="space-y-6">
          {posts.map((post) => (
            <div key={post.id} className="border p-4 rounded shadow-sm">
              <h2 className="text-lg font-semibold">{post.title}</h2>
              <p className="text-sm text-gray-500 mb-2">Category: {post.category}</p>
              <p className="text-gray-700 break-words text-justify">{post.content}</p>
            </div>
          ))}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center gap-2 mt-6 flex-wrap">
          <button
            onClick={() => setPage((p) => Math.max(p - 1, 0))}
            disabled={page === 0}
            className="px-3 py-1 bg-gray-300 rounded disabled:opacity-50"
          >
            Prev
          </button>

          {Array.from({ length: totalPages }, (_, i) => (
            <button
              key={i}
              onClick={() => setPage(i)}
              className={`px-3 py-1 rounded ${
                page === i ? "bg-blue-600 text-white" : "bg-gray-200"
              }`}
            >
              {i + 1}
            </button>
          ))}

          <button
            onClick={() => setPage((p) => Math.min(p + 1, totalPages - 1))}
            disabled={page === totalPages - 1 || totalPages === 0}
            className="px-3 py-1 bg-gray-300 rounded disabled:opacity-50"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}
