export default function Navbar() {
  return (
    <header className="py-6">
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <h1 className="text-2xl font-extrabold">★ Positivus</h1>

        <div className="flex items-center gap-8 text-sm">
          <span>About us</span>
          <span>Services</span>
          <span>Use Cases</span>
          <span>Pricing</span>
          <span>Blog</span>

          <button className="border rounded-full px-6 py-2 hover:bg-black hover:text-white">
            Request a quote
          </button>
        </div>
      </div>
    </header>
  );
}
