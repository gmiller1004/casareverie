export default function Home() {
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden">
      {/* Background layers */}
      <div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse 80% 60% at 50% 40%, rgba(107, 45, 68, 0.45) 0%, transparent 70%),
            radial-gradient(ellipse 60% 50% at 20% 80%, rgba(30, 46, 36, 0.8) 0%, transparent 60%),
            radial-gradient(ellipse 50% 40% at 80% 20%, rgba(74, 28, 46, 0.5) 0%, transparent 60%),
            linear-gradient(165deg, #1a1510 0%, #1e2e24 35%, #2a1a22 70%, #1a1510 100%)
          `,
        }}
      />

      {/* Subtle grain texture */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          backgroundRepeat: "repeat",
          backgroundSize: "128px 128px",
        }}
      />

      {/* Vignette */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 40%, rgba(10, 8, 6, 0.65) 100%)",
        }}
      />

      {/* Content */}
      <main className="relative z-10 flex flex-col items-center px-8 text-center">
        {/* Ornamental top flourish */}
        <div className="mb-10 flex items-center gap-4" aria-hidden="true">
          <span
            className="block h-px w-16 sm:w-24"
            style={{ background: "linear-gradient(to right, transparent, #c9a96e)" }}
          />
          <svg
            width="12"
            height="12"
            viewBox="0 0 12 12"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M6 0L7.5 4.5L12 6L7.5 7.5L6 12L4.5 7.5L0 6L4.5 4.5L6 0Z"
              fill="#c9a96e"
              fillOpacity="0.7"
            />
          </svg>
          <span
            className="block h-px w-16 sm:w-24"
            style={{ background: "linear-gradient(to left, transparent, #c9a96e)" }}
          />
        </div>

        <h1
          className="font-serif text-5xl font-light leading-tight tracking-wide sm:text-6xl md:text-7xl lg:text-8xl"
          style={{
            fontFamily: "var(--font-cormorant), Georgia, serif",
            color: "#f4ede4",
            textShadow: "0 2px 40px rgba(201, 169, 110, 0.15)",
          }}
        >
          Casa Reverie
          <span
            className="mt-1 block text-3xl font-normal italic sm:text-4xl md:text-5xl"
            style={{ color: "#c9a96e" }}
          >
            + Co.
          </span>
        </h1>

        {/* Ornamental divider */}
        <div className="my-10 flex items-center gap-3" aria-hidden="true">
          <span className="block h-px w-8" style={{ background: "#c9a96e", opacity: 0.4 }} />
          <span
            className="block h-1 w-1 rounded-full"
            style={{ background: "#c9a96e", opacity: 0.6 }}
          />
          <span className="block h-px w-8" style={{ background: "#c9a96e", opacity: 0.4 }} />
        </div>

        <p
          className="text-sm font-normal uppercase sm:text-base"
          style={{
            fontFamily: "var(--font-lora), Georgia, serif",
            letterSpacing: "0.35em",
            color: "#dfc99a",
            opacity: 0.85,
          }}
        >
          Coming Soon
        </p>

        {/* Ornamental bottom flourish */}
        <div className="mt-10 flex items-center gap-4" aria-hidden="true">
          <span
            className="block h-px w-16 sm:w-24"
            style={{ background: "linear-gradient(to right, transparent, #c9a96e)" }}
          />
          <svg
            width="12"
            height="12"
            viewBox="0 0 12 12"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M6 0L7.5 4.5L12 6L7.5 7.5L6 12L4.5 7.5L0 6L4.5 4.5L6 0Z"
              fill="#c9a96e"
              fillOpacity="0.7"
            />
          </svg>
          <span
            className="block h-px w-16 sm:w-24"
            style={{ background: "linear-gradient(to left, transparent, #c9a96e)" }}
          />
        </div>
      </main>
    </div>
  );
}
