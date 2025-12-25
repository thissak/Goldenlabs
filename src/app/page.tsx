export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 to-black text-white">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-slate-950/80 backdrop-blur-md border-b border-slate-800">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="text-xl font-bold">
            <span className="text-amber-400">Golden</span>
            <span className="text-white">labs</span>
          </div>
          <nav className="hidden md:flex gap-8 text-sm text-slate-400">
            <a href="#services" className="hover:text-white transition">Services</a>
            <a href="#about" className="hover:text-white transition">About</a>
            <a href="#contact" className="hover:text-white transition">Contact</a>
          </nav>
          <a
            href="#contact"
            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-medium rounded-lg transition text-sm"
          >
            Get in Touch
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            Building
            <span className="bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent"> Digital Excellence</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-10">
            We craft innovative software solutions that transform your ideas into powerful, scalable applications.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#services"
              className="px-8 py-4 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-lg transition"
            >
              Our Services
            </a>
            <a
              href="#contact"
              className="px-8 py-4 border border-slate-700 hover:border-slate-500 rounded-lg transition"
            >
              Start a Project
            </a>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 px-6 bg-slate-900/50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">Our Services</h2>
          <p className="text-slate-400 text-center mb-12 max-w-xl mx-auto">
            End-to-end software development tailored to your business needs
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Web Development",
                description: "Modern, responsive web applications built with cutting-edge technologies.",
                icon: "🌐",
              },
              {
                title: "Mobile Apps",
                description: "Native and cross-platform mobile solutions for iOS and Android.",
                icon: "📱",
              },
              {
                title: "Cloud Solutions",
                description: "Scalable cloud infrastructure and DevOps automation.",
                icon: "☁️",
              },
            ].map((service, index) => (
              <div
                key={index}
                className="p-6 rounded-xl bg-slate-800/50 border border-slate-700 hover:border-indigo-500/50 transition"
              >
                <div className="text-4xl mb-4">{service.icon}</div>
                <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
                <p className="text-slate-400">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Why Choose <span className="text-amber-400">Golden</span><span className="text-white">labs</span>?
              </h2>
              <p className="text-slate-400 mb-6 leading-relaxed">
                We are a team of passionate developers committed to delivering high-quality software solutions.
                Our expertise spans across web, mobile, and cloud technologies.
              </p>
              <ul className="space-y-4">
                {[
                  "Expert team with years of experience",
                  "Agile development methodology",
                  "Transparent communication",
                  "On-time delivery guaranteed",
                ].map((item, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <span className="text-cyan-400">✓</span>
                    <span className="text-slate-300">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { number: "50+", label: "Projects Delivered" },
                { number: "30+", label: "Happy Clients" },
                { number: "5+", label: "Years Experience" },
                { number: "24/7", label: "Support" },
              ].map((stat, index) => (
                <div
                  key={index}
                  className="p-6 rounded-xl bg-slate-800/50 border border-slate-700 text-center"
                >
                  <div className="text-3xl font-bold text-cyan-400 mb-1">{stat.number}</div>
                  <div className="text-sm text-slate-400">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6 bg-slate-900/50">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Let&apos;s Work Together</h2>
          <p className="text-slate-400 mb-8">
            Ready to start your next project? Get in touch with us today.
          </p>
          <a
            href="mailto:hello@goldenlabs.dev"
            className="inline-block px-8 py-4 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-lg transition text-lg"
          >
            hello@goldenlabs.dev
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-slate-800">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="font-bold">
            <span className="text-amber-400">Golden</span>
            <span className="text-white">labs</span>
          </div>
          <p className="text-slate-500 text-sm">
            © {new Date().getFullYear()} Goldenlabs. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
