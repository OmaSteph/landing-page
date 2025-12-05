export default function Features() {
  return (
    <section id="features" className="py-20 px-6 bg-white">
      <h2 className="text-4xl font-bold text-center mb-12 text-gray-700">Features</h2>

      <div className="grid md:grid-cols-3 gap-10 max-w-5xl mx-auto">
        
        <div className="p-8 border rounded-lg shadow-sm text-center">
          <h3 className="text-2xl font-semibold mb-4 text-gray-700">Fast</h3>
          <p className="text-gray-600">
            Optimized performance with Next.js and server-side rendering.
          </p>
        </div>

        <div className="p-8 border rounded-lg shadow-sm text-center">
          <h3 className="text-2xl font-semibold mb-4 text-gray-700">Responsive</h3>
          <p className="text-gray-600">
            Fully responsive components that look great on all devices.
          </p>
        </div>

        <div className="p-8 border rounded-lg shadow-sm text-center">
          <h3 className="text-2xl font-semibold mb-4 text-gray-700">Modern</h3>
          <p className="text-gray-600">
            Clean UI built with TailwindCSS and modern design principles.
          </p>
        </div>

      </div>
    </section>
  );
}
