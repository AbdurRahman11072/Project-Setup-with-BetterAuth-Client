"use client";

import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const { data: session, isPending } = authClient.useSession();
  const router = useRouter();
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const handleLogout = async () => {
    setIsLoggingOut(true);
    await authClient.signOut({
      fetchOptions: {
        onSuccess: () => {
          router.push("/login");
        },
      },
    });
    setIsLoggingOut(false);
  };

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-black/5 bg-white/70 backdrop-blur-md dark:border-white/5 dark:bg-black/70">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-8">
        <Link href="/" className="flex items-center gap-2 transition-opacity hover:opacity-80">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-black dark:bg-white">
            <div className="h-4 w-4 rounded-sm bg-white dark:bg-black rotate-45" />
          </div>
          <span className="text-xl font-bold tracking-tight text-black dark:text-white">
            Project <span className="text-zinc-500">Setup</span>
          </span>
        </Link>

        <div className="flex items-center gap-4">
          {!isPending && session ? (
            <div className="flex items-center gap-4">
              <span className="hidden text-sm font-medium text-zinc-600 dark:text-zinc-400 md:block">
                {session.user.name || session.user.email}
              </span>
              <button
                onClick={handleLogout}
                disabled={isLoggingOut}
                className="flex h-9 items-center justify-center rounded-full bg-black px-5 text-sm font-medium text-white transition-all hover:bg-zinc-800 disabled:opacity-50 dark:bg-white dark:text-black dark:hover:bg-zinc-200"
              >
                {isLoggingOut ? "Logging out..." : "Logout"}
              </button>
            </div>
          ) : (
             <div className="flex items-center gap-2">
                <Link href="/login" className="text-sm font-medium hover:text-zinc-600 dark:hover:text-zinc-300">
                    Login
                </Link>
             </div>
          )}
        </div>
      </div>
    </nav>
  );
}
