import React from "react";

const DataForm = () => {
  return (
    <section
      id="contact"
      className="w-full bg-black text-white py-16 px-6 flex justify-center">
      <div className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
      <div
        className="p-10 rounded-2xl shadow-[0_0_25px_rgba(244,55,231,0.3)] relative z-10"
        style={{
          background:"linear-gradient(135deg, #fb09eb 0%, #f437e7 50%, #c84cf5 100%)" }}>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-white">
            Get useful information now!
          </h1>
          <p className="text-lg font-medium text-white/90 leading-relaxed">
            If you can’t find a direct contact within the app or on the website,
            try reaching out via email. Our team will get back to you shortly.
          </p>
         </div>
        <div className="p-8 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl shadow-[0_0_20px_rgba(255,255,255,0.08)]">
          <h2 className="text-2xl font-semibold mb-6">
            <span className="text-white/70">Tell us </span>
            <span>about the task</span>
          </h2>

          <form className="space-y-5">
            <div className="flex flex-col sm:flex-row gap-4">
              <input
                type="text"
                placeholder="First name"
                className="flex-1 bg-white/10 text-white placeholder-white/60 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-pink-400 transition"
              />
              <input
                type="text"
                placeholder="Last name"
                className="flex-1 bg-white/10 text-white placeholder-white/60 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-pink-400 transition"
              />
            </div>

            <input
              type="email"
              placeholder="Email address"
              className="w-full bg-white/10 text-white placeholder-white/60 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-pink-400 transition"
            />
            <input
              type="text"
              placeholder="Company"
              className="w-full bg-white/10 text-white placeholder-white/60 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-pink-400 transition"
            />
            <textarea
              placeholder="Your message"
              rows="4"
              className="w-full bg-white/10 text-white placeholder-white/60 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-pink-400 transition resize-none"
            ></textarea>

            <button
              type="submit"
              className="w-full py-3 rounded-full bg-gradient-to-r from-[#fb09eb] via-[#f437e7] to-[#a855f7] text-white font-semibold hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 shadow-[0_0_20px_rgba(244,55,231,0.4)]"
            >
              Send
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default DataForm;

