function Contact() {
  return (
    <section className="py-24 bg-black">
      <div className="max-w-4xl mx-auto px-6 text-center">

        <p className="text-cyan-400 uppercase tracking-widest">
          Contact
        </p>

        <h2 className="text-5xl font-black mt-4">
          Let's Build Something Amazing
        </h2>

        <p className="text-gray-400 mt-6">
          Ready to scale your brand? Get in touch and let's discuss your next project.
        </p>

        <form className="mt-12 space-y-6">

          <input
            type="text"
            placeholder="Your Name"
            className="w-full bg-zinc-900 border border-zinc-800 rounded-xl p-4 outline-none focus:border-cyan-500"
          />

          <input
            type="email"
            placeholder="Your Email"
            className="w-full bg-zinc-900 border border-zinc-800 rounded-xl p-4 outline-none focus:border-cyan-500"
          />

          <textarea
            rows="5"
            placeholder="Tell us about your project..."
            className="w-full bg-zinc-900 border border-zinc-800 rounded-xl p-4 outline-none focus:border-cyan-500"
          />

          <button
            className="px-8 py-4 bg-cyan-500 text-black font-bold rounded-xl hover:scale-105 transition"
          >
            Send Message
          </button>

        </form>

      </div>
    </section>
  );
}

export default Contact;