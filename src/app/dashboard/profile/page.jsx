"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function ProfilePage() {
  const { data: session, status } = useSession();
  const router = useRouter();

  const [loading, setLoading] = useState(true);
  const [editMode, setEditMode] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    education: "",
    experience: "",
  });

  useEffect(() => {
    if (status === "unauthenticated") router.push("/");
    if (status === "authenticated") fetchProfile();
  }, [status]);

  const fetchProfile = async () => {
    try {
      setLoading(true);
      const res = await axios.get("/api/user/profile");
      // Ensure we merge with existing keys to avoid undefined inputs
      setFormData((prev) => ({ ...prev, ...res.data }));
    } catch (err) {
      console.error("Failed to fetch profile:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      await axios.put("/api/user/profile", formData);
      setEditMode(false);
      await fetchProfile();
      // Optional: Add a toast notification here
    } catch (err) {
      console.error("Failed to update profile:", err);
      alert("Failed to update profile");
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = async () => {
    setEditMode(false);
    await fetchProfile();
  };

  if (status === "loading" || loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-violet-500"></div>
      </div>
    );
  }

  return (
    <div className="w-full glass rounded-3xl p-8 md:p-12">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-violet-400 to-fuchsia-400">
          My Profile
        </h1>
      </div>

      {!editMode ? (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {Object.entries(formData).map(([key, value]) => (
              <div
                key={key}
                className={`p-4 rounded-xl bg-white/5 border border-white/5 ${key === "resume" || key === "portfolio"
                  ? "md:col-span-2"
                  : ""
                  }`}
              >
                <p className="text-xs font-bold text-zinc-500 uppercase tracking-wider mb-1">
                  {key}
                </p>
                <p className="text-zinc-200 break-words whitespace-pre-wrap">
                  {value || <span className="text-zinc-600 italic">Not set</span>}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex justify-end">
            <button
              className="bg-violet-600 hover:bg-violet-700 text-white px-6 py-3 rounded-xl transition-all shadow-lg hover:shadow-violet-500/25 font-semibold"
              onClick={() => setEditMode(true)}
            >
              Edit Profile
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSave} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {Object.entries(formData).map(([key, value]) => (
              <div
                key={key}
                className={
                  key === "resume" || key === "portfolio"
                    ? "md:col-span-2"
                    : ""
                }
              >
                <label className="block text-xs font-bold text-zinc-500 uppercase tracking-wider mb-2">
                  {key}
                </label>
                <input
                  name={key}
                  value={value || ""}
                  onChange={handleInputChange}
                  className="w-full p-4 rounded-xl bg-black/20 border border-white/10 text-white focus:outline-none focus:ring-2 focus:ring-violet-500/50 transition-all placeholder-zinc-600"
                  disabled={key === "email"}
                />
              </div>
            ))}
          </div>

          <div className="flex justify-end gap-4 mt-8">
            <button
              type="button"
              className="px-6 py-3 rounded-xl border border-white/10 text-zinc-300 hover:text-white hover:bg-white/5 transition-colors"
              onClick={handleCancel}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="bg-violet-600 hover:bg-violet-700 text-white px-6 py-3 rounded-xl transition-all shadow-lg hover:shadow-violet-500/25 font-semibold"
            >
              Save Changes
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
