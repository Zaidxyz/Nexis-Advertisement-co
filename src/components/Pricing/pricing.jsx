function Pricing() {
  const plans = [
    {
      name: "Starter",
      price: "$499",
      features: [
        "Social Media Management",
        "Basic SEO",
        "Monthly Reports",
      ],
      featured: false,
    },
    {
      name: "Growth",
      price: "$999",
      features: [
        "Advanced SEO",
        "Paid Advertising",
        "Content Strategy",
      ],
      featured: true,
    },
    {
      name: "Enterprise",
      price: "$2499",
      features: [
        "Full Marketing Team",
        "Custom Strategy",
        "Priority Support",
      ],
      featured: false,
    },
  ];

  return (
    <section className="py-24 bg-zinc-950">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">
          <p className="text-cyan-400 uppercase tracking-widest">
            Pricing
          </p>

          <h2 className="text-5xl font-black mt-4">
            Choose Your Growth Plan
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">

          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-3xl p-8 border transition-all duration-300 ${
                plan.featured
                  ? "border-cyan-500 bg-zinc-900 scale-105"
                  : "border-zinc-800 bg-black"
              }`}
            >
              {plan.featured && (
                <div className="inline-block px-4 py-1 rounded-full bg-cyan-500 text-black font-bold mb-6">
                  Most Popular
                </div>
              )}

              <h3 className="text-3xl font-bold">
                {plan.name}
              </h3>

              <div className="text-5xl font-black mt-4 text-cyan-400">
                {plan.price}
              </div>

              <ul className="mt-8 space-y-4">
                {plan.features.map((feature) => (
                  <li key={feature}>
                    ✓ {feature}
                  </li>
                ))}
              </ul>

              <button className="mt-8 w-full py-3 rounded-xl bg-cyan-500 text-black font-bold hover:scale-105 transition">
                Get Started
              </button>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Pricing;