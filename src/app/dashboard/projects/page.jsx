"use client";

import { useState, useEffect } from "react";
import axios from "axios";
import Link from "next/link";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

export default function ProjectsPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editId, setEditId] = useState(null);
  const [formData, setFormData] = useState({});

  useEffect(() => {
    if (status === "unauthenticated") router.push("/");
    else if (status === "authenticated") fetchProjects();
  }, [status, router]);

  const fetchProjects = async () => {
    try {
      const response = await axios.get("/api/user/project");
      setProjects(response.data);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching projects:", error);
      setLoading(false);
    }
  };

  const handleEditToggle = (project) => {
    if (editId === project.id) setEditId(null);
    else {
      setEditId(project.id);
      setFormData({
        title: project.title,
        description: project.description,
        technologies: project.technologies.join(", "),
      });
    }
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleUpdate = async (id) => {
    try {
      await axios.put("/api/user/project", {
        id,
        ...formData,
        technologies: JSON.stringify(
          formData.technologies.split(",").map((t) => t.trim())
        ),
      });
      setEditId(null);
      fetchProjects();
    } catch (error) {
      console.error("Error updating project:", error);
    }
  };

  const handleDelete = async (id) => {
    if (confirm("Are you sure?")) {
      try {
        await axios.delete(`/api/user/project?id=${id}`);
        fetchProjects();
      } catch (error) {
        console.error("Error deleting project:", error);
      }
    }
  };

  if (status === "loading" || loading)
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-violet-500"></div>
      </div>
    );

  return (
    <div className="w-full glass rounded-3xl p-8 md:p-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-violet-400 to-fuchsia-400">
            My Projects
          </h1>
          <p className="text-zinc-400 mt-2">Manage your portfolio to showcase your skills</p>
        </div>
        <Link
          href="/dashboard/projects/new"
          className="bg-violet-600 hover:bg-violet-700 text-white px-6 py-3 rounded-xl transition-all shadow-lg hover:shadow-violet-500/25 font-semibold flex items-center gap-2"
        >
          <span>+</span> Add Project
        </Link>
      </div>

      <div className="space-y-6">
        <AnimatePresence>
          {projects.map((project) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="bg-white/5 border border-white/5 rounded-2xl p-6 hover:bg-white/10 transition-colors"
            >
              {editId === project.id ? (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleUpdate(project.id);
                  }}
                  className="space-y-4"
                >
                  <input
                    name="title"
                    value={formData.title}
                    onChange={handleInputChange}
                    placeholder="Title"
                    className="w-full p-3 rounded-xl bg-black/20 border border-white/10 text-white focus:outline-none focus:ring-2 focus:ring-violet-500/50"
                    required
                  />
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleInputChange}
                    placeholder="Description"
                    rows={3}
                    className="w-full p-3 rounded-xl bg-black/20 border border-white/10 text-white focus:outline-none focus:ring-2 focus:ring-violet-500/50"
                    required
                  />
                  <input
                    name="technologies"
                    value={formData.technologies}
                    onChange={handleInputChange}
                    placeholder="Technologies (comma-separated)"
                    className="w-full p-3 rounded-xl bg-black/20 border border-white/10 text-white focus:outline-none focus:ring-2 focus:ring-violet-500/50"
                    required
                  />
                  <div className="flex gap-3 justify-end">
                    <button
                      type="button"
                      onClick={() => setEditId(null)}
                      className="px-4 py-2 rounded-lg border border-white/10 text-zinc-300 hover:bg-white/5 hover:text-white transition-colors"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="bg-violet-600 hover:bg-violet-700 text-white px-4 py-2 rounded-lg transition-colors shadow-lg hover:shadow-violet-500/20"
                    >
                      Save Changes
                    </button>
                  </div>
                </form>
              ) : (
                <>
                  <div className="flex justify-between items-start mb-2">
                    <h2 className="text-xl font-bold text-white">{project.title}</h2>
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEditToggle(project)}
                        className="p-2 rounded-lg hover:bg-white/10 text-zinc-400 hover:text-violet-400 transition-colors"
                        title="Edit"
                      >
                        ✎
                      </button>
                      <button
                        onClick={() => handleDelete(project.id)}
                        className="p-2 rounded-lg hover:bg-white/10 text-zinc-400 hover:text-red-400 transition-colors"
                        title="Delete"
                      >
                        🗑
                      </button>
                    </div>
                  </div>
                  <p className="text-zinc-300 mb-4">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-300 text-xs font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </>
              )}
            </motion.div>
          ))}
        </AnimatePresence>

        {projects.length === 0 && !loading && (
          <div className="text-center py-20 text-zinc-500">
            <p>No projects found. Add your first project to get started!</p>
          </div>
        )}
      </div>
    </div>
  );
}
