export default function Footer() {
  return (
    <footer className="bg-black py-16">
      <div className="max-w-7xl mx-auto px-6 text-white flex justify-between items-center">
        <h1 className="font-bold text-xl">★ Positivus</h1>

        <div className="flex gap-4">
          <input
            placeholder="Email"
            className="px-4 py-2 rounded text-black"
          />
          <button className="bg-[#B9FF66] text-black px-6 rounded">
            Subscribe
          </button>
        </div>
      </div>
    </footer>
  );
}
