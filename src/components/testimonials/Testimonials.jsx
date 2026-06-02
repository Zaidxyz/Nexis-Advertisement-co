function Testimonials() {
  const testimonials = [
    {
      name: "Michael Thompson",
      company: "Luxury Estates",
      review:
        "Nexis transformed our lead generation strategy and doubled our qualified inquiries within months.",
    },
    {
      name: "Emma Rodriguez",
      company: "FitCore",
      review:
        "The team delivered outstanding creative campaigns and exceptional ROI.",
    },
    {
      name: "James Parker",
      company: "ShopSphere",
      review:
        "Professional, data-driven, and highly responsive. We saw measurable growth almost immediately.",
    },
  ];

  return (
    <section className="py-24 bg-black">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">
          <p className="text-cyan-400 uppercase tracking-widest">
            Testimonials
          </p>

          <h2 className="text-5xl font-black mt-4">
            Trusted By Growing Brands
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">

          {testimonials.map((item) => (
            <div
              key={item.name}
              className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 hover:border-cyan-500 transition"
            >
              <div className="text-cyan-400 text-4xl mb-4">
                "
              </div>

              <p className="text-gray-300 leading-relaxed">
                {item.review}
              </p>

              <div className="mt-6">
                <h3 className="font-bold text-lg">
                  {item.name}
                </h3>

                <p className="text-gray-500">
                  {item.company}
                </p>
              </div>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Testimonials;