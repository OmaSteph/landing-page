export default function Hero() {
  return (
    <section className="text-center py-20 px-6 bg-gradient-to-b from-white to-gray-100">
      <h1 className="text-5xl md:text-6xl font-extrabold text-gray-800">
        Build Your Modern Web Experience
      </h1>

      <p className="mt-6 text-gray-600 max-w-2xl mx-auto text-lg">
        A clean and simple landing page built with Next.js, TypeScript and TailwindCSS.
      </p>

      <button className="mt-8 px-8 py-4 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition">
        Get Started
      </button>
    </section>
  );
}
