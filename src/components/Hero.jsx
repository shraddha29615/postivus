export default function Hero() {
  return (
    <div className="grid grid-cols-2 items-center px-12 py-20">
      <div>
        <h1 className="text-6xl font-bold leading-tight">
          Navigating the <br />
          digital landscape <br />
          for success
        </h1>

        <p className="mt-6 text-gray-600">
          Our digital marketing agency helps businesses grow online.
        </p>

        <button className="mt-6 bg-black text-white px-6 py-3 rounded-full">
          Book a consultation
        </button>
      </div>

      <img
        src="https://cdn-icons-png.flaticon.com/512/1041/1041916.png"
        alt=""
        className="w-96 ml-auto"
      />
    </div>
  );
}
