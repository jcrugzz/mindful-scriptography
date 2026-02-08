export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <h1 className="text-4xl font-light tracking-tight text-foreground sm:text-5xl md:text-6xl">
        Mindful Scriptography
      </h1>
      <p className="mt-4 text-sm tracking-widest uppercase text-foreground/50">
        Technology Consulting &middot; Mindfulness &middot; Human-First
      </p>
      <div className="mt-12 flex flex-col items-center gap-3">
        <span className="text-lg font-light text-foreground/70">
          Coming Soon
        </span>
        <div className="h-px w-16 bg-foreground/20" />
      </div>
    </div>
  );
}
