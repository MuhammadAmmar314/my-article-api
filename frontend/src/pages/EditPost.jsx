import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../api";
import PostForm from "../components/PostForm";
import toast from "react-hot-toast";

export default function EditPost() {
  const { id } = useParams();
  const [form, setForm] = useState({ title: "", content: "", category: "" });
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  useEffect(() => {
    api.get(`/article/${id}`).then((res) => setForm(res.data));
  }, [id]);

  const handleSubmit = async (status) => {
    try {
      setErrors({});
      await api.put(`/article/${id}`, { ...form, status });
      toast.success("Post berhasil diupdate!");
      navigate("/all");
    } catch (error) {
      if(error.response && error.response.data && error.response.data.errors){
        setErrors(error.response.data.errors)
      } else {
        console.error(error);
        alert("Something went wrong");
      }
      toast.error("Gagal mengupdate post.");
    }
  };

  const handleBack = () => {
    navigate("/all");
  }

  return (
    <div className="p-6">
      <header className="flex flex-rows items-center justify-between mb-4">
        <h1 className="text-xl">Edit Post</h1>
        <button className="bg-gray-600 text-white rounded px-4 py-2 hover:bg-gray-700 transition-colors" onClick={handleBack}>Back</button>
      </header>
      <PostForm form={form} setForm={setForm} onSubmit={handleSubmit} errors={errors} />
    </div>
  );
}
