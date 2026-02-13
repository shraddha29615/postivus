export default function Brands() {
  const brands = ["Amazon", "Dribbble", "Hubspot", "Notion", "Netflix", "Zoom"];

  return (
    <section className="py-10">
      <div className="max-w-7xl mx-auto px-6 flex justify-between text-gray-400 font-semibold">
        {brands.map((b) => (
          <span key={b}>{b}</span>
        ))}
      </div>
    </section>
  );
}
