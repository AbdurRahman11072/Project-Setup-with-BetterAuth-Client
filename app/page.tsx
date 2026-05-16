import Image from "next/image";
import Navbar from "@/components/Navbar";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-zinc-50 dark:bg-black font-sans">
      <Navbar />
      
      <main className="flex flex-1 flex-col items-center justify-center px-4 py-20">
        <div className="w-full max-w-3xl space-y-12">
          <div className="flex flex-col items-center gap-8 sm:items-start">
            <Image
              className="dark:invert transition-transform hover:scale-105 duration-300"
              src="/next.svg"
              alt="Next.js logo"
              width={140}
              height={30}
              priority
            />
            
            <div className="space-y-4">
              <h1 className="text-4xl font-bold tracking-tight text-black dark:text-zinc-50 sm:text-5xl">
                Welcome to your <span className="text-zinc-500">Secure</span> Dashboard.
              </h1>
              <p className="text-xl leading-relaxed text-zinc-600 dark:text-zinc-400">
                You have successfully authenticated. This page is now protected and only visible to logged-in users.
              </p>
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <div className="group rounded-2xl border border-black/5 bg-white p-8 transition-all hover:border-black/10 hover:shadow-sm dark:border-white/5 dark:bg-zinc-900/50">
               <h3 className="text-lg font-semibold text-black dark:text-white">Protected Route</h3>
               <p className="mt-2 text-zinc-600 dark:text-zinc-400">The middleware ensures that this page is only accessible when you're signed in.</p>
            </div>
            
            <div className="group rounded-2xl border border-black/5 bg-white p-8 transition-all hover:border-black/10 hover:shadow-sm dark:border-white/5 dark:bg-zinc-900/50">
               <h3 className="text-lg font-semibold text-black dark:text-white">Auth Client Proxy</h3>
               <p className="mt-2 text-zinc-600 dark:text-zinc-400">Requests to Better Auth are now proxied through your Next.js server for seamless security.</p>
            </div>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row">
            <a
              className="flex h-12 items-center justify-center gap-2 rounded-full bg-black px-8 text-sm font-medium text-white transition-all hover:bg-zinc-800 dark:bg-white dark:text-black dark:hover:bg-zinc-200"
              href="https://nextjs.org/docs"
              target="_blank"
              rel="noopener noreferrer"
            >
              Learn More
            </a>
            <a
              className="flex h-12 items-center justify-center rounded-full border border-black/10 px-8 text-sm font-medium text-black transition-all hover:bg-black/5 dark:border-white/10 dark:text-white dark:hover:bg-white/5"
              href="https://www.better-auth.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Better Auth Docs
            </a>
          </div>
        </div>
      </main>
    </div>
  );
}
