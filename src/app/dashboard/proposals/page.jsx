"use client";

import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";

export default function ProposalsPage() {
  const { data: session, status } = useSession();
  const router = useRouter();

  const [proposals, setProposals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [technologies, setTechnologies] = useState("");
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/register");
      return;
    }
    if (status === "authenticated") {
      fetchProposals();
    }
  }, [status]);

  const fetchProposals = async () => {
    try {
      setLoading(true);
      const res = await axios.get("/api/user/proposal");
      setProposals(res.data);
    } catch (err) {
      console.error("Failed to fetch proposals:", err);
      setError(err.response?.data?.error || "Failed to fetch proposals");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    const techArray = technologies
      ? technologies
        .split(",")
        .map((t) => t.trim())
        .filter((t) => t)
      : [];

    try {
      setGenerating(true);
      const res = await axios.post("/api/user/proposal", {
        jobOffer: { title, description, technologies: techArray },
      });
      setProposals([...proposals, res.data]);
      setSuccess("Proposal created successfully!");
      setTitle("");
      setDescription("");
      setTechnologies("");
    } catch (err) {
      console.error("Failed to create proposal:", err);
      setError(err.response?.data?.error || "Failed to create proposal");
    } finally {
      setGenerating(false);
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
      <div className="mb-8">
        <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-violet-400 to-fuchsia-400">
          My Proposals
        </h1>
        <p className="text-zinc-400 mt-2">Generate AI-powered proposals tailored to your profile</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Create Proposal Form */}
        <div>
          <div className="bg-white/5 border border-white/5 rounded-2xl p-6 md:p-8">
            <h2 className="text-xl font-bold text-white mb-6">Create New Proposal</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-zinc-500 uppercase tracking-wider mb-2">Job Title</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full p-3 rounded-xl bg-black/20 border border-white/10 text-white focus:outline-none focus:ring-2 focus:ring-violet-500/50 placeholder-zinc-600"
                  placeholder="e.g. Senior React Developer"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-zinc-500 uppercase tracking-wider mb-2">Job Description</label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={6}
                  className="w-full p-3 rounded-xl bg-black/20 border border-white/10 text-white focus:outline-none focus:ring-2 focus:ring-violet-500/50 placeholder-zinc-600"
                  placeholder="Paste the job description here..."
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-zinc-500 uppercase tracking-wider mb-2">Required Technologies</label>
                <input
                  type="text"
                  value={technologies}
                  onChange={(e) => setTechnologies(e.target.value)}
                  className="w-full p-3 rounded-xl bg-black/20 border border-white/10 text-white focus:outline-none focus:ring-2 focus:ring-violet-500/50 placeholder-zinc-600"
                  placeholder="e.g. React, Node.js, Tailwind (optional)"
                />
              </div>

              {error && <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm text-center">{error}</div>}
              {success && <div className="p-3 rounded-lg bg-green-500/10 border border-green-500/20 text-green-400 text-sm text-center">{success}</div>}

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full bg-violet-600 hover:bg-violet-700 text-white px-6 py-3 rounded-xl transition-all shadow-lg hover:shadow-violet-500/25 font-bold disabled:opacity-50 disabled:cursor-not-allowed"
                  disabled={generating}
                >
                  {generating ? (
                    <div className="flex items-center justify-center gap-2">
                      <div className="animate-spin rounded-full h-4 w-4 border-2 border-white/50 border-t-white"></div>
                      <span>Generating...</span>
                    </div>
                  ) : "Generate Proposal"}
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Existing Proposals */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-white mb-4">Past Proposals</h2>
          {proposals.length === 0 ? (
            <div className="p-8 rounded-2xl bg-white/5 border border-white/5 text-center">
              <p className="text-zinc-500">No proposals generated yet.</p>
            </div>
          ) : (
            <div className="space-y-4 max-h-[800px] overflow-y-auto pr-2 custom-scrollbar">
              {proposals.slice().reverse().map((proposal) => (
                <div
                  key={proposal.id}
                  className="bg-white/5 border border-white/5 p-6 rounded-2xl hover:bg-white/10 transition-colors"
                >
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="font-bold text-white text-lg">{proposal.jobOffer?.title || "Untitled Job"}</h3>
                      <span className="text-xs font-mono text-zinc-500 uppercase">{new Date().toLocaleDateString()}</span>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-green-500/10 border border-green-500/20 text-green-400 text-xs font-bold uppercase tracking-wide">
                      {proposal.status}
                    </span>
                  </div>

                  <div className="bg-black/30 rounded-xl p-4 border border-white/5">
                    <p className="whitespace-pre-line text-zinc-300 text-sm leading-relaxed font-mono">
                      {proposal.proposalText}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
