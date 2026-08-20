export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 bg-zinc-50 p-8 text-center dark:bg-black">
      <h1 className="text-3xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
        Viora
      </h1>
      <p className="max-w-md text-lg text-zinc-600 dark:text-zinc-400">
        Turn a single portrait photo and a prompt into a presenter-style talking
        video.
      </p>
    </main>
  );
}