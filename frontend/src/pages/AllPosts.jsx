import { useEffect, useState } from "react";
import api from "../api";
import PostTable from "../components/PostTable";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

export default function AllPosts() {
    const navigate = useNavigate();
    const [tab, setTab] = useState("all");
    const [posts, setPosts] = useState([]);
    const [page, setPage] = useState(0);
    const [totalPages, setTotalPages] = useState(0);
    const limit = 10;
    
    const fetchPosts = async (status = "", pageIndex = 0) => {
        try {
            const offset = pageIndex * limit;
            let url = `/article/${limit}/${offset}`;
            if(status){
                url += `?status=${status}`;
            }
            const res = await api.get(url);
            setPosts(res.data.posts || []);
            setTotalPages(Math.ceil((res.data.total || 0) / limit));
        } catch (error) {
            console.error("Failed to fetch posts", error);
            setPosts([]);
            setTotalPages(0);
        }
    };

    const handleTabClick = (status) => {
        if (tab === status) {
            setTab("");
            setPage(0);
            fetchPosts("", 0);
        } else {
            setTab(status);
            setPage(0);
            fetchPosts(status, 0);
        }
    };

    const handleEdit = (id) => {
        navigate(`/edit/${id}`);
    };

    const handleTrash = async (id) => {
        toast(
            (t) => (
            <div className="flex flex-col gap-2">
                <span>Are you sure to delete this post?</span>
                <div className="flex gap-2 justify-end">
                <button
                    className="bg-gray-200 px-3 py-1 rounded"
                    onClick={() => toast.dismiss(t.id)}
                >
                    No
                </button>
                <button
                    className="bg-red-600 text-white px-3 py-1 rounded"
                    onClick={async () => {
                    toast.dismiss(t.id);
                    try {
                        await api.delete(`/article/${id}/delete`);
                        toast.success("Post berhasil dipindahkan ke trash!");
                        fetchPosts(tab, page);
                    } catch (err) {
                        toast.error("Gagal menghapus post.");
                    }
                    }}
                >
                    Yes
                </button>
                </div>
            </div>
            ),
            { duration: Infinity, position: "top-center" }
        );
    };

    const handlePageClick = (i) => {
        setPage(i);
        fetchPosts(tab === "all" ? "" : tab, i);
    };

    const handlePrev = () => {
        if (page > 0) {
        const newPage = page - 1;
        setPage(newPage);
        fetchPosts(tab === "all" ? "" : tab, newPage);
        }
    };

    const handleNext = () => {
        if (page < totalPages - 1) {
        const newPage = page + 1;
        setPage(newPage);
        fetchPosts(tab === "all" ? "" : tab, newPage);
        }
    };

    useEffect(() => {
        fetchPosts(tab === "all" ? "" : tab, page);
    }, []);

    return (
        <div className="p-6">
            <div className="flex gap-4 mb-4">
                {["publish", "draft", "trash"].map((t) => (
                <button
                    key={t}
                    className={`px-4 py-2 rounded ${
                    tab === t ? "bg-blue-600 text-white" : "bg-gray-200"
                    }`}
                    onClick={() => handleTabClick(t)}
                >
                    {t.charAt(0).toUpperCase() + t.slice(1)}
                </button>
                ))}
            </div>

            <PostTable posts={posts} onEdit={handleEdit} onTrash={handleTrash} />

            {totalPages > 1 && (
                <div className="flex justify-center gap-2 mt-4 flex-wrap">
                    <button
                        onClick={handlePrev}
                        disabled={page === 0}
                        className="px-3 py-1 bg-gray-300 rounded disabled:opacity-50"
                    >
                        Prev
                    </button>

                    {Array.from({ length: totalPages }, (_, i) => (
                        <button
                        key={i}
                        onClick={() => handlePageClick(i)}
                        className={`px-3 py-1 rounded ${
                            page === i ? "bg-blue-600 text-white" : "bg-gray-200"
                        }`}
                        >
                        {i + 1}
                        </button>
                    ))}

                    <button
                        onClick={handleNext}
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
