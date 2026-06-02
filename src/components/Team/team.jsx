function Team() {
  const members = [
    {
      name: "Zaid Zhonbedkar",
      role: "Growth Strategist and AI Specialist",
    },
    {
      name: "Akshaj Jaiswal",
      role: "Business Development and Client Success",
    },
    {
      name: "Ishit Jain",
      role: "Performance Marketer and Business Strategist",
    },
  ];

  return (
    <section className="py-24 bg-zinc-950">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">
          <p className="text-cyan-400 uppercase tracking-widest">
            Team
          </p>

          <h2 className="text-5xl font-black mt-4">
            Meet The Experts
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">

          {members.map((member) => (
            <div
              key={member.name}
              className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 text-center hover:border-cyan-500 transition"
            >
              <div className="w-28 h-28 rounded-full bg-gradient-to-br from-cyan-500 to-purple-500 mx-auto mb-6"></div>

              <h3 className="text-2xl font-bold">
                {member.name}
              </h3>

              <p className="text-gray-400 mt-2">
                {member.role}
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Team;