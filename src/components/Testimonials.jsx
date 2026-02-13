export default function Testimonials() {
  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto bg-black text-white rounded-3xl px-12 py-16">
        <h2 className="text-4xl font-extrabold mb-10">Testimonials</h2>

        <div className="grid grid-cols-3 gap-8">
          {[1, 2, 3].map((i) => (
            <div key={i} className="border border-gray-700 rounded-xl p-6">
              <p className="text-sm">
                “We saw amazing results working with Positivus. Highly recommended!”
              </p>
              <p className="mt-4 font-bold">John Doe</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
