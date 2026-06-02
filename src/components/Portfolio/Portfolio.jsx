function Portfolio() {
  const projects = [
    {
      title: "Luxury Real Estate",
      category: "Lead Generation",
    },
    {
      title: "E-Commerce Growth",
      category: "Performance Marketing",
    },
    {
      title: "Fitness Brand",
      category: "Social Media",
    },
  ];

  return (
    <section className="py-24 bg-black">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">
          <p className="text-cyan-400 uppercase tracking-widest">
            Portfolio
          </p>

          <h2 className="text-5xl font-black mt-4">
            Work That Delivers Results
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">

          {projects.map((project) => (
            <div
              key={project.title}
              className="group bg-zinc-900 rounded-3xl overflow-hidden border border-zinc-800 hover:border-cyan-500 transition"
            >
              <div className="h-64 bg-gradient-to-br from-cyan-500/20 to-purple-500/20"></div>

              <div className="p-6">
                <h3 className="text-2xl font-bold">
                  {project.title}
                </h3>

                <p className="text-gray-400 mt-2">
                  {project.category}
                </p>
              </div>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Portfolio;