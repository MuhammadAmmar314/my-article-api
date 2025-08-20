export default function PostForm({ form, setForm, onSubmit, errors }) {
    return (
        <form className="space-y-4" onSubmit={onSubmit}>
            <input
                type="text"
                placeholder="Title"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                className="w-full border p-2"
            />
            {errors.title && <p className="text-red-500 text-sm !m-0">{errors.title}</p>}
            <textarea
                placeholder="Content"
                value={form.content}
                onChange={(e) => setForm({ ...form, content: e.target.value })}
                className="w-full border p-2 h-40"
            />
            {errors.content && <p className="text-red-500 text-sm !m-0">{errors.content}</p>}
            <input
                type="text"
                placeholder="Category"
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className="w-full border p-2"
            />
            {errors.category && <p className="text-red-500 text-sm !@m-0">{errors.category}</p>}
            <div className="flex gap-4">
                <button
                    type="button"
                    onClick={() => onSubmit("publish")}
                    className={`${form.status == 'publish' ? 'bg-green-600 text-white' : 'bg-white text-green-600'} px-4 py-2 rounded border-2 border-solid border-green-600 hover:bg-green-600 hover:text-white`}
                >
                    Publish
                </button>
                <button
                    type="button"
                    onClick={() => onSubmit("draft")}
                    className={`${form.status == 'draft' ? 'bg-green-600 text-white' : 'bg-white text-green-600'} px-4 py-2 rounded border-2 border-solid border-green-600 hover:bg-green-600 hover:text-white`}
                >
                    Draft
                </button>
            </div>
        </form>
    );
}
