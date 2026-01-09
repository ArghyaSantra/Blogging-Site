export default function LandingHero({ onSignUpClick }) {
  return (
    <section className="relative overflow-hidden bg-[#faf6ef]">
      <div className="mx-auto grid min-h-[85vh] max-w-7xl grid-cols-1 items-center px-6 md:grid-cols-2">
        {/* LEFT */}
        <div>
          <h1 className="font-serif text-6xl font-medium leading-[1.05] text-gray-900 md:text-7xl">
            Human
            <br />
            stories & ideas
          </h1>

          <p className="mt-6 max-w-md text-lg text-gray-700">
            A place to read, write, and deepen your understanding
          </p>

          <button
            className="mt-8 rounded-full bg-black px-8 py-3 text-white hover:bg-gray-900 transition"
            onClick={onSignUpClick}
          >
            Start reading
          </button>
        </div>

        {/* RIGHT (Artwork placeholder) */}
        <div className="relative hidden h-full md:block">
          {/* Green flower */}
          <div className="absolute right-32 top-24 h-32 w-32 rounded-full bg-green-500 opacity-90" />

          {/* Green square */}
          <div className="absolute bottom-32 right-20 h-48 w-48 bg-green-500" />

          {/* Decorative dots / lines */}
          <div className="absolute right-10 bottom-16 text-gray-400">✦ ✦ ✦</div>
        </div>
      </div>
    </section>
  );
}
