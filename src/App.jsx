const navItems = [
  "Home",
  "About Us",
  "Our Menu",
  "Page",
  "Blog",
  "Contact"
];

const avatars = [
  "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=facearea&w=100&h=100",
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=facearea&w=100&h=100",
  "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=facearea&w=100&h=100",
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=facearea&w=100&h=100"
];

export default function App() {
  return (
    <div className="min-h-screen bg-neutral-950">
      <div
        className="relative min-h-screen bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1457460866886-40ef8d4b42a0?auto=format&fit=crop&w=1600&q=80')"
        }}
      >
        <div className="absolute inset-0 hero-overlay" />

        <header className="relative z-10 px-6 pt-6 sm:px-10 lg:px-16">
          <nav className="flex flex-wrap items-center justify-between gap-6 rounded-full bg-white/90 px-6 py-4 text-neutral-800 shadow-soft backdrop-blur">
            <div className="text-2xl font-bold tracking-tight text-neutral-900">
              <span className="font-display text-3xl">f</span>
              <span className="font-display text-3xl text-ember-500">u</span>
              <span className="font-display text-3xl">dio</span>
            </div>

            <ul className="hidden flex-1 items-center justify-center gap-8 text-sm font-medium lg:flex">
              {navItems.map((item, index) => (
                <li
                  key={item}
                  className={
                    index === 0
                      ? "text-ember-600"
                      : "text-neutral-700 hover:text-ember-600"
                  }
                >
                  {item}
                </li>
              ))}
            </ul>

            <div className="flex items-center gap-4">
              <button className="hidden rounded-full border border-neutral-200 bg-white px-3 py-2 text-neutral-500 shadow-sm lg:flex">
                <span className="text-lg">🔍</span>
              </button>
              <button className="flex items-center gap-3 rounded-full bg-ember-500 px-5 py-2.5 text-sm font-semibold text-white shadow-glow">
                Order Now
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/90 text-ember-600">
                  →
                </span>
              </button>
            </div>
          </nav>
        </header>

        <main className="relative z-10 px-6 pb-16 pt-16 sm:px-10 lg:px-16">
          <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
            <section className="space-y-8">
              <div className="inline-flex items-center gap-3 rounded-full border border-ember-500/40 bg-neutral-950/60 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-ember-500">
                <span className="text-base">🍔</span>
                Welcome to Fudio
              </div>

              <div className="space-y-4">
                <h1 className="font-display text-4xl leading-tight text-white sm:text-5xl lg:text-6xl">
                  Delicious Fast Food
                  <span className="block text-ember-500">Experience</span>
                </h1>
                <p className="max-w-xl text-sm text-white/70 sm:text-base">
                  Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ut elit tellus,
                  luctus nec ullamcorper mattis, pulvinar dapibus leo.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-6">
                <div className="flex -space-x-3">
                  {avatars.map((avatar, index) => (
                    <img
                      key={avatar}
                      src={avatar}
                      alt={`Customer ${index + 1}`}
                      className="h-12 w-12 rounded-full border-2 border-white/80 object-cover"
                    />
                  ))}
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-white/80 bg-neutral-900/70 text-lg">
                    +
                  </div>
                </div>
                <div>
                  <p className="text-lg font-semibold text-white">500+ Recipes</p>
                  <p className="text-xs text-white/60">Verified by customers</p>
                </div>
              </div>
            </section>

            <section className="relative flex flex-col items-center justify-center">
              <div className="relative w-full max-w-md">
                <div className="absolute right-4 top-4 flex items-center gap-3 rounded-2xl bg-white px-4 py-3 text-neutral-700 shadow-soft">
                  <span className="text-xl font-bold text-ember-500">G</span>
                  <div>
                    <p className="text-sm font-semibold">Google</p>
                    <p className="text-xs text-neutral-500">Reviewed By</p>
                  </div>
                </div>

                <div className="absolute bottom-8 right-0 flex items-center gap-3 rounded-2xl bg-white px-4 py-3 text-neutral-700 shadow-soft">
                  <span className="text-xl">🍃</span>
                  <div>
                    <p className="text-sm font-semibold">Organic</p>
                    <p className="text-xs text-ember-500">100%</p>
                  </div>
                </div>

                <img
                  src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=80"
                  alt="Burger"
                  className="w-full rounded-[32px] object-cover shadow-soft"
                />
              </div>
            </section>
          </div>
        </main>
      </div>
    </div>
  );
}
