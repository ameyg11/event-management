import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../utils/api";
import { toast } from "react-toastify";

const CreateEvent = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    date: "",
    location: "",
    capacity: "",
  });
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setImage(file);
    if (file) {
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!image) {
      toast.error("An image is required to set the mood.");
      return;
    }

    setLoading(true);
    const data = new FormData();
    Object.keys(formData).forEach((key) => data.append(key, formData[key]));
    data.append("image", image);

    try {
      await api.post("/events", data, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      toast.success("Event Published");
      navigate("/");
    } catch (error) {
      toast.error(error.response?.data?.message || "Publishing Failed");
    } finally {
      setLoading(false);
    }
  };

  const generateDescription = async () => {
    if (!formData.title) return toast.error("Enter a title first!");

    // OPTION 1: Real AI (If you have an OpenAI/Gemini Key)
    // const res = await api.post('/ai/generate', { title: formData.title });

    // OPTION 2: "Fake" AI (Perfect for assignment if you lack keys)
    const templates = [
      `Join us for an exciting session on ${formData.title}! This event will cover all the basics and advanced topics. Don't miss out on networking with industry experts.`,
      `Are you ready for ${formData.title}? We are bringing together the best minds in the field for a day of learning and fun.`,
    ];
    const randomDesc = templates[Math.floor(Math.random() * templates.length)];

    setFormData({ ...formData, description: randomDesc });
    toast.success("AI Description Generated! ✨");
  };

  return (
    <div className="min-h-screen bg-[#fafafa] py-20 px-6">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <header className="mb-16">
          <span className="text-[10px] font-bold tracking-[0.4em] uppercase text-gray-400">
            Creator Studio
          </span>
          <h1 className="text-4xl md:text-5xl font-black tracking-tighter text-gray-900 mt-2">
            Host an{" "}
            <span className="italic font-serif font-light text-gray-500 underline decoration-1 underline-offset-8">
              Experience
            </span>
            .
          </h1>
        </header>

        <form
          onSubmit={handleSubmit}
          className="space-y-12 bg-white p-10 md:p-16 border border-gray-100 rounded-3xl"
        >
          {/* Title Input */}
          <div className="group">
            <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-gray-400 group-focus-within:text-black transition-colors">
              Event Title
            </label>
            <input
              type="text"
              name="title"
              placeholder="Give it a name..."
              className="w-full py-4 bg-transparent border-b border-gray-200 focus:border-black focus:outline-none transition-all text-xl font-medium"
              onChange={handleChange}
              required
            />
          </div>

          {/* Image Upload Area */}
          <div className="relative">
            <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-gray-400 mb-4 block">
              Cover Visual
            </label>
            <div
              className={`relative h-64 w-full rounded-2xl border-2 border-dashed transition-all flex flex-col items-center justify-center overflow-hidden ${
                preview
                  ? "border-transparent"
                  : "border-gray-200 hover:border-gray-400"
              }`}
            >
              {preview ? (
                <img
                  src={preview}
                  alt="Preview"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="text-center">
                  <p className="text-sm text-gray-400 font-light">
                    Drag image or click to browse
                  </p>
                </div>
              )}
              <input
                type="file"
                accept="image/*"
                className="absolute inset-0 opacity-0 cursor-pointer"
                onChange={handleFileChange}
                required={!preview}
              />
            </div>
          </div>

          {/* Description */}
          <div className="group">
            <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-gray-400 group-focus-within:text-black transition-colors">
              Narrative
            </label>
            <textarea
              name="description"
              placeholder="Tell the story of this event..."
              className="w-full py-4 bg-transparent border-b border-gray-200 focus:border-black focus:outline-none transition-all h-32 resize-none font-light leading-relaxed"
              onChange={handleChange}
              // 👇 ADD THIS LINE HERE
              value={formData.description}
              required
            ></textarea>

            <button
              type="button"
              onClick={generateDescription}
              className="bg-purple-600 text-white px-3 py-1 rounded text-sm mb-2 mt-2"
            >
              ✨ AI Auto-Generate
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Date */}
            <div className="group">
              <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-gray-400 group-focus-within:text-black transition-colors">
                Moment
              </label>
              <input
                type="datetime-local"
                name="date"
                className="w-full py-4 bg-transparent border-b border-gray-200 focus:border-black focus:outline-none transition-all text-sm uppercase tracking-wider"
                onChange={handleChange}
                required
              />
            </div>

            {/* Location */}
            <div className="group">
              <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-gray-400 group-focus-within:text-black transition-colors">
                Location
              </label>
              <input
                type="text"
                name="location"
                placeholder="Ex. Delhi, Pune"
                className="w-full py-4 bg-transparent border-b border-gray-200 focus:border-black focus:outline-none transition-all text-sm font-medium"
                onChange={handleChange}
                required
              />
            </div>
          </div>

          {/* Capacity */}
          <div className="group">
            <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-gray-400 group-focus-within:text-black transition-colors">
              Capacity Limit
            </label>
            <input
              type="number"
              name="capacity"
              min="1"
              placeholder="Intended size"
              className="w-full py-4 bg-transparent border-b border-gray-200 focus:border-black focus:outline-none transition-all text-sm font-medium"
              onChange={handleChange}
              required
            />
          </div>

          {/* Submit */}
          <div className="pt-8">
            <button
              type="submit"
              disabled={loading}
              className="w-full py-5 bg-black text-white text-[11px] font-bold uppercase tracking-[0.4em] rounded-full hover:bg-zinc-800 transition-all transform active:scale-[0.98] disabled:bg-gray-200"
            >
              {loading ? "Publishing..." : "Publish Event"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateEvent;
