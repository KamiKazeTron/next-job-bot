import { getServerSession } from "next-auth";
import { authOptions } from "../api/auth/[...nextauth]/route";
import { redirect } from "next/navigation";

export default async function Dashboard() {
  const session = await getServerSession(authOptions);
  if (!session || !session.user) redirect("/");

  return (
    <div className="glass rounded-3xl p-8 md:p-12 text-center md:text-left">
      <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-violet-400 to-fuchsia-400 mb-4">
        Welcome Back, {session.user.name || "Creator"}!
      </h1>
      <p className="text-zinc-400 text-lg mb-8 max-w-2xl">
        Here is your command center. Update your profile to get better AI recommendations, add your latest projects, or generate a winning proposal.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-violet-500/50 transition-colors">
          <div className="w-12 h-12 rounded-full bg-violet-500/20 text-violet-400 flex items-center justify-center mb-4 text-xl">
            👤
          </div>
          <h3 className="text-xl font-bold text-white mb-2">Profile</h3>
          <p className="text-zinc-500 text-sm">Keep your skills and experience up to date.</p>
        </div>
        <div className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-violet-500/50 transition-colors">
          <div className="w-12 h-12 rounded-full bg-fuchsia-500/20 text-fuchsia-400 flex items-center justify-center mb-4 text-xl">
            📂
          </div>
          <h3 className="text-xl font-bold text-white mb-2">Projects</h3>
          <p className="text-zinc-500 text-sm">Showcase your best work to the AI.</p>
        </div>
        <div className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-violet-500/50 transition-colors">
          <div className="w-12 h-12 rounded-full bg-indigo-500/20 text-indigo-400 flex items-center justify-center mb-4 text-xl">
            🚀
          </div>
          <h3 className="text-xl font-bold text-white mb-2">Proposals</h3>
          <p className="text-zinc-500 text-sm">Generate and manage your proposals.</p>
        </div>
      </div>
    </div>
  );
}
