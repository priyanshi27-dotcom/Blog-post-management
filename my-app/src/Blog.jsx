import { useState } from "react";

export default function Blogs() {
    /**
     * Stores all blogs in memory
     * Each blog: { id, title, description, status }
     */
    const [blogs, setBlogs] = useState([]);

    /**
     * Controls modal visibility
     */
    const [showModal, setShowModal] = useState(false);

    /**
     * Stores id of blog being edited
     * null means "create mode"
     */
    const [editingId, setEditingId] = useState(null); /** */

    /**
     * Form state for create/edit
     */
    const [form, setForm] = useState({
        title: "",
        description: "",
        status: "draft",
    });

    /**
     * Open modal in CREATE mode
     */
    const openCreateModal = () => {
        setForm({ title: "", description: "", status: "draft" });
        setEditingId(null);
        setShowModal(true);
    };

    /**
     * Open modal in EDIT mode
     */
    const openEditModal = (blog) => {
        setForm(blog); // preload form with existing blog data
        setEditingId(blog.id);
        setShowModal(true);
    };

    /**
     * Close modal and reset editing state
     */
    const closeModal = () => {
        setShowModal(false);
        setEditingId(null);                
    };

    /**
     * Handle input / textarea / select changes
     */
    const handleChange = (e) => {
        const { name, value } = e.target; 
        setForm((prev) => ({ ...prev, [name]: value }));   /// this function is used to get value of each input field //
    };

    /**
     * Create or Update blog
     */
    const handleSubmit = (e) => {
        e.preventDefault();

        // basic validation
        if (!form.title.trim()) return;

        if (editingId) {   
            // UPDATE existing blog
            setBlogs((prev) =>
                prev.map((blog) =>
                    blog.id === editingId ? { ...blog, ...form } : blog
                )
            );
        } else {
            // CREATE new blog
            setBlogs((prev) => [
                ...prev,
                {
                    id: Date.now(), // simple unique id
                    ...form,
                },
            ]);
        }

        closeModal();
    };

    /**
     * Delete blog
     */
    const handleDelete = (id) => {
        setBlogs((prev) => prev.filter((blog) => blog.id !== id));
    };

    return (
        <div className="max-w-3xl mx-auto p-6">
            {/* Header */}
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold uppercase">Blogs</h2>

                <button
                    onClick={openCreateModal}
                    className="bg-black text-white px-4 py-2 rounded hover:bg-gray-800"
                >
                    + New Blog
                </button>
            </div>

            {/* Blog List */}
            {blogs.length === 0 && (
                <p className="text-gray-500">No record found</p>
            )}

            <div className="space-y-4">
                {blogs.map((blog) => (
                    <div
                        key={blog.id}
                        className="border rounded p-4 flex justify-between items-start"
                    >
                        <div>
                            <h3 className="font-semibold text-lg">{blog.title}</h3>

                            <p className="text-gray-600 text-sm mt-1">
                                {blog.description}
                            </p>

                            <span
                                className={`inline-block mt-2 text-xs px-2 py-1 rounded ${blog.status === "publish"
                                    ? "bg-green-100 text-green-700"
                                    : "bg-yellow-100 text-yellow-700"
                                    }`}
                            >
                                {blog.status}
                            </span>
                        </div>

                        {/* Actions */}
                        <div className="flex gap-2">
                            <button
                                onClick={() => openEditModal(blog)}
                                className="text-sm px-3 py-1 border rounded hover:bg-gray-100"
                            >
                                Edit
                            </button>

                            <button
                                onClick={() => handleDelete(blog.id)}
                                className="text-sm px-3 py-1 border rounded text-red-600 hover:bg-red-50"
                            >
                                Delete
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {/* Modal */}
            {showModal && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
                    <div className="bg-white w-full max-w-lg rounded p-6">
                        {/* Modal Header */}
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-xl font-semibold">
                                {editingId ? "Edit Blog" : "Create Blog"}
                            </h3>

                            <button
                                onClick={closeModal}
                                className="text-gray-500 hover:text-black"
                            >
                                ✕
                            </button>
                        </div>

                        {/* Form */}
                        <form onSubmit={handleSubmit} className="space-y-3">
                            <input
                                name="title"
                                placeholder="Title"
                                value={form.title}
                                onChange={handleChange}
                                className="w-full border rounded px-3 py-2"
                            />

                            <textarea
                                name="description"
                                placeholder="Description"
                                value={form.description}
                                onChange={handleChange}
                                rows={4}
                                className="w-full border rounded px-3 py-2"
                            />

                            <select
                                name="status"
                                value={form.status}
                                onChange={handleChange}
                                className="w-full border rounded px-3 py-2"
                            >
                                <option value="draft">Draft</option>
                                <option value="publish">Publish</option>
                            </select>

                            {/* Actions */}
                            <div className="flex justify-end gap-2 pt-2">
                                <button
                                    type="button"
                                    onClick={closeModal}
                                    className="px-4 py-2 border rounded"
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    className="px-4 py-2 bg-black text-white rounded"
                                >
                                    {editingId ? "Update" : "Save"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}

