function CaseStudies() {
  const studies = [
    {
      title: "E-Commerce Brand",
      result: "327% Lead Growth",
      desc: "Scaled customer acquisition using AI-driven ad campaigns.",
    },
    {
      title: "Real Estate Company",
      result: "₹1.8Cr Revenue",
      desc: "Automated lead nurturing and appointment booking.",
    },
    {
      title: "Local Business",
      result: "12x ROAS",
      desc: "Built a complete growth engine using Meta & Google Ads.",
    },
  ];

  return (
    <section className="py-32">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">
          <p className="text-cyan-400 uppercase tracking-[4px] text-sm">
            CASE STUDIES
          </p>

          <h2 className="mt-4 text-5xl font-black">
            Real Results.
            <span className="block text-zinc-500">
              Measurable Growth.
            </span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">

          {studies.map((item) => (
            <div
              key={item.title}
              className="p-8 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-md hover:border-cyan-500/30 transition"
            >
              <p className="text-zinc-400">
                {item.title}
              </p>

              <h3 className="text-4xl font-black mt-4 bg-gradient-to-r from-cyan-400 to-purple-500 text-transparent bg-clip-text">
                {item.result}
              </h3>

              <p className="mt-4 text-zinc-400">
                {item.desc}
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default CaseStudies;