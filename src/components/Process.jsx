function Step({ number, title }) {
  return (
    <div className="border rounded-3xl p-8 flex justify-between items-center">
      <div className="flex gap-6 items-center">
        <span className="text-3xl font-bold">{number}</span>
        <h3 className="font-semibold">{title}</h3>
      </div>
      <span className="text-xl">+</span>
    </div>
  );
}

export default function Process() {
  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-bold mb-10">Our Working Process</h2>

        <div className="space-y-6">
          <Step number="01" title="Consultation" />
          <Step number="02" title="Research and Strategy Development" />
        </div>
      </div>
    </section>
  );
}
