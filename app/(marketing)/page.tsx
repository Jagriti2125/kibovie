
const features = [
  {
    number: "01",
    title: "Discover yourself",
    description:
      "Understand what matters to you, where you are today, and the person you want to become.",
    symbol: "✳",
  },
  {
    number: "02",
    title: "Design your life",
    description:
      "Turn your vision into meaningful goals, monthly chapters, and achievable weekly plans.",
    symbol: "❀",
  },
  {
    number: "03",
    title: "Grow little by little",
    description:
      "Build gentle routines, celebrate small wins, and make progress at your own pace.",
    symbol: "↗",
  },
];

const domains = [
  "Career & purpose",
  "Health & wellbeing",
  "Personal growth",
  "Relationships",
  "Learning & creativity",
  "Experiences & joy",
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#FAF7F2] text-[#533745]">
      {/* Navigation */}
      <header className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 lg:px-12">
        <a href="#" className="flex items-center gap-2">
          <span className="text-3xl text-[#AB4E68]">✿</span>
          <span className="text-2xl font-semibold tracking-[0.12em]">
            KIBOVIE
          </span>
        </a>

        <nav className="hidden items-center gap-9 text-sm text-[#76656A] md:flex">
          <a href="#philosophy" className="transition hover:text-[#AB4E68]">
            Our philosophy
          </a>
          <a href="#experience" className="transition hover:text-[#AB4E68]">
            The experience
          </a>
          <a href="#domains" className="transition hover:text-[#AB4E68]">
            Life domains
          </a>
        </nav>

        <a
          href="#begin"
          className="rounded-full border border-[#AB4E68] px-5 py-2.5 text-sm font-medium text-[#AB4E68] transition hover:bg-[#AB4E68] hover:text-white"
        >
          Begin your journey ↗
        </a>
      </header>

      {/* Hero */}
      <section className="relative mx-auto grid max-w-7xl items-center gap-14 px-6 pb-24 pt-16 lg:grid-cols-2 lg:px-12 lg:pb-32 lg:pt-24">
        <div className="relative z-10">
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-[#E7D9D0] bg-white/70 px-4 py-2 text-xs tracking-wide text-[#9D9171]">
            <span>✳</span>
            YOUR PERSONAL LIFE DESIGN SPACE
          </div>

          <h1 className="max-w-2xl text-5xl font-medium leading-[1.12] tracking-tight sm:text-6xl lg:text-7xl">
            Your life is
            <br />
            <span className="font-serif italic text-[#AB4E68]">
              yours to bloom.
            </span>
          </h1>

          <p className="mt-8 max-w-lg text-base leading-8 text-[#76656A] sm:text-lg">
            A little more intention. A little more courage. A little more
            you. Create a life that feels as beautiful as the one you imagine.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4" id="begin">
            <a
              href="#experience"
              className="rounded-full bg-[#AB4E68] px-7 py-4 text-sm font-medium text-white shadow-lg shadow-[#AB4E68]/15 transition hover:-translate-y-1 hover:bg-[#914158]"
            >
              Explore your possibilities <span className="ml-2">↗</span>
            </a>
            <a
              href="#philosophy"
              className="px-4 py-3 text-sm font-medium text-[#76656A] transition hover:text-[#AB4E68]"
            >
              Discover our philosophy
            </a>
          </div>

          <div className="mt-14 flex items-center gap-4 border-t border-[#E9DED5] pt-7">
            <span className="text-3xl font-serif italic text-[#AB4E68]">
              ∞
            </span>
            <p className="text-sm leading-6 text-[#9D9171]">
              Petite à petit, je deviens ∞
              <br />
              <span className="text-xs text-[#A99B91]">
                Little by little, I become limitless.
              </span>
            </p>
          </div>
        </div>

        {/* Visual composition */}
        <div className="relative mx-auto flex min-h-[440px] w-full max-w-xl items-center justify-center sm:min-h-[540px]">
          <div className="absolute h-[330px] w-[330px] rounded-full bg-[#EBDDD5] sm:h-[430px] sm:w-[430px]" />
          <div className="absolute h-[260px] w-[260px] rounded-full border border-[#C4A287]/60 sm:h-[350px] sm:w-[350px]" />

          <div className="relative z-10 w-[85%] max-w-[390px] rotate-[-3deg] rounded-[2rem] border border-white/80 bg-[#FFFDF9] p-7 shadow-2xl shadow-[#533745]/10 sm:p-9">
            <div className="flex items-center justify-between">
              <span className="text-xs tracking-[0.2em] text-[#9D9171]">
                YOUR LIFE BLUEPRINT
              </span>
              <span className="text-xl text-[#AB4E68]">✿</span>
            </div>

            <div className="mt-9">
              <p className="font-serif text-3xl italic text-[#AB4E68]">
                La Vie en Fleur
              </p>
              <h2 className="mt-2 text-2xl font-medium text-[#533745]">
                A life in bloom.
              </h2>
              <p className="mt-3 text-sm leading-6 text-[#8C7B7A]">
                Your dreams, your direction, your next little steps.
              </p>
            </div>

            <div className="mt-8 space-y-5">
              {[
                ["Your vision", "Imagine the life you want"],
                ["Your chapters", "Give every month a purpose"],
                ["Your little steps", "Make progress every day"],
              ].map(([title, description], index) => (
                <div key={title} className="flex items-center gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F2E7E2] font-serif text-lg text-[#AB4E68]">
                    {["✧", "❀", "↗"][index]}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-[#533745]">
                      {title}
                    </p>
                    <p className="mt-1 text-xs text-[#9D9171]">
                      {description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-9 rounded-2xl bg-[#F4ECE6] p-4">
              <p className="font-serif text-lg italic text-[#AB4E68]">
                Become who you wish to be
              </p>
              <p className="mt-2 text-[10px] tracking-[0.18em] text-[#9D9171]">
                ONE DAY AT A TIME
              </p>
            </div>
          </div>

          <div className="absolute right-0 top-10 rounded-2xl border border-white bg-white/90 px-5 py-4 shadow-lg shadow-[#533745]/5">
            <span className="text-2xl text-[#AB4E68]">✿</span>
            <p className="mt-1 text-xs text-[#76656A]">Grow at your pace</p>
          </div>

          <div className="absolute bottom-12 left-0 rounded-2xl border border-white bg-white/90 px-5 py-4 shadow-lg shadow-[#533745]/5">
            <p className="font-serif text-2xl italic text-[#AB4E68]">∞</p>
            <p className="text-xs text-[#76656A]">Possibility awaits</p>
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section
        id="philosophy"
        className="border-y border-[#E9DED5] bg-[#F2EAE3] px-6 py-24 text-center"
      >
        <p className="text-xs tracking-[0.28em] text-[#9D9171]">
          A DIFFERENT WAY TO GROW
        </p>
        <h2 className="mx-auto mt-6 max-w-3xl font-serif text-4xl leading-tight text-[#533745] sm:text-5xl">
          You dont have to change your whole life overnight.
          <span className="italic text-[#AB4E68]">
            {" "}Just begin.
          </span>
        </h2>
        <p className="mx-auto mt-7 max-w-2xl text-sm leading-8 text-[#76656A] sm:text-base">
          Life is not a race to become someone else. It is an ongoing journey
          of discovering yourself, exploring possibilities, and creating
          meaningful moments along the way.
        </p>
      </section>

      {/* Experience */}
      <section
        id="experience"
        className="mx-auto max-w-7xl px-6 py-24 lg:px-12"
      >
        <div className="max-w-2xl">
          <p className="text-xs tracking-[0.25em] text-[#9D9171]">
            THE KIBOVIE EXPERIENCE
          </p>
          <h2 className="mt-5 font-serif text-4xl text-[#533745] sm:text-5xl">
            A little structure.
            <br />
            <span className="italic text-[#AB4E68]">
              A lot of possibility.
            </span>
          </h2>
          <p className="mt-5 text-sm leading-7 text-[#76656A]">
            Everything you need to turn your intentions into a life you
            actively participate in.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {features.map((feature) => (
            <article
              key={feature.number}
              className="rounded-[1.75rem] border border-[#E9DED5] bg-white/70 p-8 transition duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-[#533745]/5"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs tracking-widest text-[#9D9171]">
                  {feature.number}
                </span>
                <span className="text-3xl text-[#AB4E68]">
                  {feature.symbol}
                </span>
              </div>
              <h3 className="mt-10 font-serif text-2xl text-[#533745]">
                {feature.title}
              </h3>
              <p className="mt-4 text-sm leading-7 text-[#887779]">
                {feature.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Life domains */}
      <section
        id="domains"
        className="bg-[#533745] px-6 py-24 text-[#FAF7F2]"
      >
        <div className="mx-auto max-w-7xl lg:px-6">
          <p className="text-xs tracking-[0.25em] text-[#D4B9A8]">
            YOUR LIFE, IN ITS ENTIRETY
          </p>
          <div className="mt-5 grid gap-12 lg:grid-cols-2">
            <div>
              <h2 className="font-serif text-4xl leading-tight sm:text-5xl">
                Every part of you
                <br />
                <span className="italic text-[#D9A4A8]">
                  deserves room to grow.
                </span>
              </h2>
              <p className="mt-6 max-w-md text-sm leading-7 text-[#D7C7C5]">
                Your life is more than a checklist. Make space for ambition,
                wellbeing, connection, creativity, and the little things that
                make you feel alive.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {domains.map((domain, index) => (
                <div
                  key={domain}
                  className="flex items-center gap-3 rounded-2xl border border-white/15 bg-white/[0.05] p-4 text-sm text-[#F7EDE7]"
                >
                  <span className="text-[#D9A4A8]">
                    {["✧", "❀", "✳", "♡", "⌘", "☼"][index]}
                  </span>
                  {domain}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Closing */}
      <section className="px-6 py-24 text-center">
        <span className="text-4xl text-[#AB4E68]">✿</span>
        <h2 className="mx-auto mt-6 max-w-2xl font-serif text-4xl leading-tight text-[#533745] sm:text-5xl">
          The life you imagine begins with the life you live today.
        </h2>
        <p className="mt-6 text-sm text-[#9D9171]">
          Little by little. Chapter by chapter. Bloom by bloom.
        </p>
        <a
          href="#"
          className="mt-9 inline-flex rounded-full bg-[#AB4E68] px-8 py-4 text-sm font-medium text-white transition hover:-translate-y-1 hover:bg-[#914158]"
        >
          Your journey starts here ↗
        </a>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#E9DED5] px-6 py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
          <div className="flex items-center gap-2">
            <span className="text-xl text-[#AB4E68]">✿</span>
            <span className="text-sm font-semibold tracking-[0.15em]">
              KIBOVIE
            </span>
          </div>
          <p className="text-xs text-[#9D9171]">
            A life filled with possibility. © 2026 KIBOVIE.
          </p>
          <p className="font-serif text-sm italic text-[#AB4E68]">
            Petite à petit, je deviens ∞
          </p>
        </div>
      </footer>
    </main>
  );
}
