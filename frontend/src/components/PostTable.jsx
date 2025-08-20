import { Edit, Trash2 } from "lucide-react";

export default function PostTable({ posts, onEdit, onTrash }) {
    return (
        <table className="w-full border-collapse border border-gray-300">
            <thead>
                <tr className="bg-gray-100">
                    <th className="border p-2">Title</th>
                    <th className="border p-2">Category</th>
                    <th className="border p-2">Action</th>
                </tr>
            </thead>
            <tbody>
                {(!posts || posts.length === 0) ? (
                    <tr>
                        <td colSpan={3} className="text-center p-4 text-gray-500">
                        No posts found.
                        </td>
                    </tr>
                    ) : (
                    posts.map((post) => (
                        <tr key={post.id} className="hover:bg-gray-50">
                            <td className="border p-2 break-words max-w-xs">{post.title}</td>
                            <td className="border p-2 break-words max-w-xs">{post.category}</td>
                            <td className="border p-2 flex gap-2 justify-center">
                                <Edit
                                className="cursor-pointer text-blue-600 hover:text-blue-800 transition-colors"
                                onClick={() => onEdit(post.id)}
                                />
                                {post.status !== "trash" && (
                                    <Trash2
                                        className="cursor-pointer text-red-600 hover:text-red-800 transition-colors"
                                        onClick={() => onTrash(post.id)}
                                    />
                                )}
                            </td>
                        </tr>
                    ))
                )}
            </tbody>
        </table>
    );
}
