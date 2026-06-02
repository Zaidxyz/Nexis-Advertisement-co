function ContactCTA() {
  return (
    <section className="relative py-32 overflow-hidden">

      {/* Glow */}
      <div className="absolute w-[500px] h-[500px] bg-cyan-500/20 blur-[150px] rounded-full left-[-100px] top-0" />

      <div className="absolute w-[500px] h-[500px] bg-purple-500/20 blur-[150px] rounded-full right-[-100px] bottom-0" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">

        <div className="rounded-[40px] border border-white/10 bg-white/5 backdrop-blur-xl p-12 md:p-20 text-center">

          <p className="text-cyan-400 tracking-[4px] uppercase text-sm">
            Ready To Scale?
          </p>

          <h2 className="mt-6 text-5xl md:text-7xl font-black leading-tight">
            Let's Build
            <span className="block bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-500 text-transparent bg-clip-text">
              Something Extraordinary
            </span>
          </h2>

          <p className="max-w-2xl mx-auto mt-8 text-zinc-400 text-lg">
            From AI automations to performance marketing,
            we build systems that generate predictable growth.
          </p>

          <div className="flex flex-col md:flex-row gap-4 justify-center mt-12">

            <button className="px-8 py-4 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 font-semibold hover:scale-105 transition">
              Start Project
            </button>

            <button className="px-8 py-4 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 transition">
              Book Discovery Call
            </button>

          </div>

        </div>

      </div>

    </section>
  );
}

export default ContactCTA;