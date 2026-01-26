"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { Eye, EyeOff } from "lucide-react";

export default function Register() {
  const router = useRouter();
  const [formData, setFormData] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    // Password Validation
    const passwordRegex = /^(?=.*[A-Z])(?=.*\d).{8,20}$/;
    if (formData.password && !passwordRegex.test(formData.password)) {
      setError(
        <ul className="list-disc pl-5 text-left space-y-1">
          <li>Password must be between 8 and 20 characters long</li>
          <li>Password must contain 1 uppercase letter and 1 number</li>
        </ul>
      );
      setLoading(false);
      return;
    }

    try {
      const res = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      let data;
      try {
        data = await res.json();
      } catch (jsonError) {
        throw new Error("Server error: Failed to parse response.");
      }

      if (!res.ok) {
        throw new Error(data.error || "Failed to register. Please try again.");
      }

      setSuccess("Account created! Please check your email to verify your account before logging in.");
      setTimeout(() => router.push("/login"), 4000);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center py-20 px-4">
      <div className="w-full max-w-2xl glass rounded-3xl p-8 md:p-10">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-violet-400 to-fuchsia-400">
            Create Your Account
          </h1>
          <p className="text-zinc-400 mt-2">Join Next Job Bot and start generating proposals</p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <div className="grid grid-cols-1 gap-5">
            {[
              "email",
              "password",
            ].map((field) => (
              <div key={field}>
                <label className="block text-xs font-medium text-zinc-400 mb-1 ml-1 uppercase tracking-wider">
                  {field}
                </label>
                <div className="relative">
                  <input
                    type={
                      field === "password"
                        ? (showPassword ? "text" : "password")
                        : "email"
                    }
                    name={field}
                    placeholder={`Enter your ${field}`}
                    onChange={handleChange}
                    required={true}
                    className="w-full p-4 rounded-xl bg-white/5 border border-white/10 text-white placeholder-zinc-600 focus:outline-none focus:ring-2 focus:ring-violet-500/50 focus:border-violet-500/50 transition-all"
                  />
                  {field === "password" && (
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-white transition-colors"
                    >
                      {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>

          {error && <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm text-center">{error}</div>}
          {success && (
            <div className="p-3 rounded-lg bg-green-500/10 border border-green-500/20 text-green-400 text-sm text-center">{success}</div>
          )}

          <button
            type="submit"
            disabled={loading}
            className={`mt-4 py-4 rounded-xl font-bold text-white shadow-lg transition-all ${loading
              ? "bg-zinc-700 cursor-not-allowed"
              : "bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:opacity-90 hover:scale-[1.01] shadow-violet-500/20"
              }`}
          >
            {loading ? "Creating Account..." : "Sign Up"}
          </button>

          <p className="text-zinc-400 text-center text-sm mt-2">
            Already have an account?{" "}
            <a href="/login" className="text-violet-400 hover:text-violet-300 font-medium transition-colors">
              Login
            </a>
          </p>
        </form>
      </div>
    </div>
  );
}
