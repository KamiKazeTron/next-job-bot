"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";

export default function DashboardLayout({ children }) {
    const pathname = usePathname();

    const menuItems = [
        { name: "Overview", path: "/dashboard" },
        { name: "Profile", path: "/dashboard/profile" },
        { name: "Projects", path: "/dashboard/projects" },
        { name: "Proposals", path: "/dashboard/proposals" },
    ];

    return (
        <div className="min-h-screen pt-20 px-4 md:px-8 pb-8 flex flex-col md:flex-row gap-6">
            {/* Sidebar */}
            <motion.aside
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.5 }}
                className="w-full md:w-64 glass rounded-3xl p-6 h-fit md:sticky md:top-24"
            >
                <div className="mb-6 px-2">
                    <h2 className="text-zinc-500 text-xs font-bold uppercase tracking-wider">Menu</h2>
                </div>
                <nav>
                    <ul className="space-y-2">
                        {menuItems.map((item) => {
                            const isActive = pathname === item.path;
                            return (
                                <li key={item.name}>
                                    <Link
                                        href={item.path}
                                        className={`block px-4 py-3 rounded-xl font-medium transition-all ${isActive
                                                ? "bg-violet-600 text-white shadow-lg shadow-violet-500/25"
                                                : "text-zinc-400 hover:text-white hover:bg-white/5"
                                            }`}
                                    >
                                        {item.name}
                                    </Link>
                                </li>
                            );
                        })}
                    </ul>
                </nav>
            </motion.aside>

            {/* Main Content */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="flex-1 w-full"
            >
                {children}
            </motion.div>
        </div>
    );
}
