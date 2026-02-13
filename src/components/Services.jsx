function Card({ title }) {
  return (
    <div className="bg-[#B9FF66] rounded-3xl p-10 flex justify-between items-center h-[150px]">
      <div>
        <h3 className="text-xl font-bold">{title}</h3>
        <p className="underline mt-3 text-sm">Learn more</p>
      </div>

      <div className="w-20 h-20 bg-white rounded-xl" />
    </div>
  );
}

export default function Services() {
  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-extrabold mb-12">Services</h2>

        <div className="grid grid-cols-2 gap-12">
          <Card title="Search engine optimization" />
          <Card title="Pay-per-click advertising" />
        </div>
      </div>
    </section>
  );
}
