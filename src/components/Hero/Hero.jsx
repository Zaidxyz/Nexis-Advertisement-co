import { motion } from "framer-motion";

function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-40">

      {/* Glow 1 */}
      <div className="absolute w-[700px] h-[700px] bg-cyan-500/20 blur-[180px] rounded-full top-[-250px] left-[-150px]" />

      {/* Glow 2 */}
      <div className="absolute w-[600px] h-[600px] bg-purple-600/20 blur-[180px] rounded-full bottom-[-250px] right-[-150px]" />

      {/* Grid */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
        }}
      />

      <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="relative z-10 max-w-7xl mx-auto px-6 text-center"
>
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-cyan-500/20 bg-white/5 backdrop-blur-md">
          <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></div>

          <span className="text-cyan-300 text-sm font-medium">
            NEXT GENERATION AI AGENCY
          </span>
        </div>

        {/* Heading */}
        <h1 className="mt-10 text-6xl md:text-8xl lg:text-[110px] font-black leading-none tracking-tight">

          We Build

          <span className="block bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-500 text-transparent bg-clip-text">
            Intelligent
          </span>

          Systems.
        </h1>

        {/* Subtext */}
        <p className="mt-8 max-w-3xl mx-auto text-lg md:text-xl text-zinc-400 leading-relaxed">
          AI Automation • Lead Generation • Creative Production •
          Performance Marketing • Business Intelligence • Growth Systems
        </p>

        {/* Buttons */}
        <div className="mt-12 flex flex-col sm:flex-row gap-4 justify-center">

          <button className="px-8 py-4 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 font-semibold hover:scale-105 transition duration-300">
            Start Project
          </button>

          <button className="px-8 py-4 rounded-xl border border-white/10 bg-white/5 backdrop-blur-md hover:bg-white/10 transition duration-300">
            View Work
          </button>

        </div>

        {/* Trust Row */}
        <div className="mt-24">

          <p className="text-zinc-500 uppercase tracking-[4px] text-xs">
            Trusted Growth Stack
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-10 text-zinc-600 font-semibold">

            <span>Meta Ads</span>
            <span>Google Ads</span>
            <span>OpenAI</span>
            <span>HubSpot</span>
            <span>Notion</span>
            <span>Zapier</span>

          </div>

        </div>

      </motion.div>

    </section>
  );
}

export default Hero;