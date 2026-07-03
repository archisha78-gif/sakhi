export default function CTA() {
  return (
    <section className="py-24 px-6 bg-pink-600 text-white">
      <div className="max-w-5xl mx-auto text-center">

        <h2 className="text-5xl font-bold">
          Ready to Meet Sakhi?
        </h2>

        <p className="mt-6 text-lg text-pink-100">
          Experience the future of AI-powered healthcare,
          emotional wellbeing and women's safety.
        </p>

        <div className="mt-10 flex flex-col md:flex-row justify-center gap-5">

          <button className="bg-white text-pink-600 px-8 py-4 rounded-full font-bold hover:bg-gray-100 transition">
            View Prototype
          </button>

          <button className="border-2 border-white px-8 py-4 rounded-full hover:bg-white hover:text-pink-600 transition">
            Learn More
          </button>

        </div>

      </div>
    </section>
  );
}