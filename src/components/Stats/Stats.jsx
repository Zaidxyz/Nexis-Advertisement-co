import CountUpModule from "react-countup";

const CountUp = CountUpModule.default;


function Stats() {
  const stats = [
    { value: 150, suffix: "+", label: "Projects" },
    { value: 95, suffix: "%", label: "Client Retention" },
    { value: 25, suffix: "M+", label: "Impressions" },
    { value: 12, suffix: "x", label: "Average ROI" },
  ];

  return (
    <section className="py-24 bg-zinc-950">
      <div className="max-w-7xl mx-auto px-6">

        <div className="grid md:grid-cols-4 gap-8 text-center">

          {stats.map((item) => (
            <div key={item.label}>
                <h2 className="text-5xl font-black text-cyan-400">
                    <CountUp
                     end={item.value}
                    duration={3}
                    />
                    {item.suffix}
              </h2>
              <p className="text-gray-400 mt-3">
                {item.label}
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Stats;