export default function Home() {
  return (
    <main className="min-h-screen bg-gray-950 text-white">
      {/* Navigation */}
      <nav className="flex justify-between items-center px-8 py-6">
        <h1 className="text-2xl font-bold text-blue-400">
          MyBrand
        </h1>

        <div className="space-x-6">
          <a href="#home" className="hover:text-blue-400 transition">Home</a>
          <a href="#about" className="hover:text-blue-400 transition">About</a>
          <a href="#contact" className="hover:text-blue-400 transition">Contact</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section
        id="home"
        className="min-h-[80vh] flex flex-col items-center justify-center text-center px-6"
      >
        <h2 className="text-5xl font-bold mb-6">
          Welcome to My World
        </h2>

        <p className="text-gray-400 text-lg max-w-xl mb-8">
          Get ready to explore the world of modern web development.
        </p>

        <a
          href="#about"
          className="bg-blue-600 hover:bg-blue-700 px-8 py-3 rounded-lg font-semibold transition"
        >
          Get Started
        </a>
      </section>

      {/* Features */}
      <section id="about" className="py-20 px-8 text-center">
        <h2 className="text-3xl font-bold mb-10">
          Our Features
        </h2>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {[
            "Fast Performance",
            "Responsive Design",
            "Easy to Customize",
          ].map((feature) => (
            <div
              key={feature}
              className="bg-gray-900 p-8 rounded-xl border border-gray-800 hover:border-blue-600 transition"
            >
              <h3 className="text-xl font-semibold mb-3">
                {feature}
              </h3>
              <p className="text-gray-400">
                Built with modern web technologies.
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer
        id="contact"
        className="text-center py-8 border-t border-gray-800"
      >
        <p className="text-gray-400">
          © 2026 MyBrand. All rights reserved.
        </p>
      </footer>
    </main>
  );
}