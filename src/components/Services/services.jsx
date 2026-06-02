import { Bot, Brain, Megaphone, Workflow } from "lucide-react";

const services = [
  {
    icon: <Bot size={40} />,
    title: "AI Agents",
    description:
      "Custom AI agents that automate customer support, lead qualification and business operations.",
  },
  {
    icon: <Workflow size={40} />,
    title: "Automation Systems",
    description:
      "End-to-end workflows connecting your tools, CRM and customer journeys.",
  },
  {
    icon: <Megaphone size={40} />,
    title: "AI Advertising",
    description:
      "Performance-driven campaigns powered by data, AI insights and automation.",
  },
  {
    icon: <Brain size={40} />,
    title: "AI Consulting",
    description:
      "Strategy, implementation and optimization of AI across your business.",
  },
];

function Services() {
  return (
    <section className="py-32 bg-black relative">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-20">
          <p className="text-cyan-400 uppercase tracking-widest">
            Services
          </p>

          <h2 className="text-5xl font-black text-white mt-4">
            What We Build
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {services.map((service) => (
            <div
              key={service.title}
              className="group p-8 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl hover:border-cyan-400/40 transition-all"
            >
              <div className="text-cyan-400 mb-6">
                {service.icon}
              </div>

              <h3 className="text-2xl font-bold text-white mb-4">
                {service.title}
              </h3>

              <p className="text-gray-400">
                {service.description}
              </p>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}

export default Services;