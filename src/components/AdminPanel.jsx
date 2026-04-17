import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  LayoutDashboard,
  Image,
  LogOut,
  Trash2,
  Plus,
  Search,
} from "lucide-react";
import toast from "react-hot-toast";

const AdminPanel = () => {
  const [type, setType] = useState("events");
  const [items, setItems] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [search, setSearch] = useState("");

  const [showUpload, setShowUpload] = useState(false);

  // files
  const [images, setImages] = useState([]);
  const [preview, setPreview] = useState([]);

  // magazine fields
  const [title, setTitle] = useState("");
  const [month, setMonth] = useState("");
  const [year, setYear] = useState("");
  const [tabs, setTabs] = useState("");

  // ================= FETCH =================
  const fetchData = async () => {
    const res = await fetch(`http://localhost:5050/api/${type}`);
    const data = await res.json();
    setItems(data);
    setFiltered(data);
  };

  useEffect(() => {
    fetchData();
  }, [type]);

  // ================= SEARCH =================
  useEffect(() => {
    const f = items.filter((item) =>
      (item.caption || item.description || item.title || "")
        .toLowerCase()
        .includes(search.toLowerCase())
    );
    setFiltered(f);
  }, [search, items]);

  // ================= FILE =================
  const handleFile = (e) => {
    const files = Array.from(e.target.files);
    setImages(files);
    setPreview(files.map((f) => URL.createObjectURL(f)));
  };

  // ================= UPLOAD =================
  const handleUpload = async () => {
    try {
      const formData = new FormData();

      // images / pdf
      images.forEach((img) => formData.append("images", img));

      formData.append("type", type);

      // magazines extra fields
      if (type === "magazines") {
        formData.append("title", title);
        formData.append("month", month);
        formData.append("year", year);
        formData.append("tabs", tabs); // JSON string
      }

      await fetch("http://localhost:5050/api/upload", {
        method: "POST",
        headers: {
          Authorization: localStorage.getItem("token"),
        },
        body: formData,
      });

      toast.success("Uploaded 🚀");
      setShowUpload(false);
      setPreview([]);

      // reset fields
      setTitle("");
      setMonth("");
      setYear("");
      setTabs("");

      fetchData();
    } catch (err) {
      toast.error("Upload failed");
    }
  };

  // ================= DELETE =================
  const handleDelete = async (id) => {
    await fetch(`http://localhost:5050/api/delete/${type}/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: localStorage.getItem("token"),
      },
    });

    toast.success("Deleted");
    setItems(items.filter((i) => i.id !== id));
  };

  return (
    <div className="min-h-screen flex bg-[#0b0f2f] text-white">

      {/* SIDEBAR */}
      <div className="w-64 bg-white/5 backdrop-blur-xl border-r border-white/10 p-6 flex flex-col">
        <h2 className="text-xl font-semibold mb-8 flex gap-2">
          <LayoutDashboard size={18} /> Admin
        </h2>

        {["events", "carousel", "magazines"].map((t) => (
          <button
            key={t}
            onClick={() => setType(t)}
            className={`flex gap-2 mb-3 ${
              type === t ? "text-orange-400" : "text-gray-400"
            }`}
          >
            <Image size={16} /> {t}
          </button>
        ))}

        <button
          onClick={() => {
            localStorage.removeItem("token");
            window.location.href = "/login";
          }}
          className="mt-auto text-red-400 flex gap-2"
        >
          <LogOut size={16} /> Logout
        </button>
      </div>

      {/* MAIN */}
      <div className="flex-1 p-8">

        {/* TOP */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl capitalize">{type}</h1>

          <div className="flex items-center gap-4">

            {/* SEARCH */}
            <div className="flex items-center bg-white/10 px-3 py-2 rounded">
              <Search size={16} />
              <input
                placeholder="Search..."
                className="bg-transparent ml-2 outline-none"
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            {/* ADD */}
            <button
              onClick={() => setShowUpload(true)}
              className="bg-orange-500 px-4 py-2 rounded flex gap-2"
            >
              <Plus size={16} /> Add
            </button>
          </div>
        </div>

        {/* GRID */}
        <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filtered.map((item) => (
            <motion.div
              key={item.id}
              whileHover={{ y: -5 }}
              className="bg-white/5 rounded-xl overflow-hidden group"
            >
              <img
                src={item.src || item.image_url || item.cover}
                className="w-full h-40 object-cover"
              />

              <div className="p-3 flex justify-between items-center">
                <span className="text-sm truncate">
                  {item.caption || item.description || item.title}
                </span>

                <button
                  onClick={() => handleDelete(item.id)}
                  className="opacity-0 group-hover:opacity-100 text-red-400"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* ================= MODAL ================= */}
      {showUpload && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center">

          <div className="bg-[#020617] p-6 rounded-xl w-[420px]">

            <h2 className="mb-4 text-lg font-semibold">
              Upload {type}
            </h2>

            {/* FILE INPUT */}
            <input
              type="file"
              multiple={type !== "magazines"}
              onChange={handleFile}
            />

            {/* PREVIEW */}
            <div className="flex gap-2 mt-3 flex-wrap">
              {preview.map((p, i) => (
                <img key={i} src={p} className="w-16 h-16 rounded" />
              ))}
            </div>

            {/* MAGAZINE FIELDS */}
            {type === "magazines" && (
              <div className="mt-4 flex flex-col gap-2">

                <input
                  placeholder="Title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="p-2 bg-[#0b0f2f] rounded"
                />

                <input
                  placeholder="Month"
                  value={month}
                  onChange={(e) => setMonth(e.target.value)}
                  className="p-2 bg-[#0b0f2f] rounded"
                />

                <input
                  placeholder="Year"
                  value={year}
                  onChange={(e) => setYear(e.target.value)}
                  className="p-2 bg-[#0b0f2f] rounded"
                />

                <textarea
                  placeholder='Tabs JSON [{"name":"Cover","page":1}]'
                  value={tabs}
                  onChange={(e) => setTabs(e.target.value)}
                  className="p-2 bg-[#0b0f2f] rounded"
                />
              </div>
            )}

            {/* BUTTONS */}
            <div className="flex justify-end gap-3 mt-4">
              <button onClick={() => setShowUpload(false)}>Cancel</button>

              <button
                onClick={handleUpload}
                className="bg-orange-500 px-4 py-2 rounded"
              >
                Upload
              </button>
            </div>

          </div>
        </div>
      )}
    </div>
  );
};

export default AdminPanel;