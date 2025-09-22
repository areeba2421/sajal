export default function BuildingWebsite() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-gray-100 via-white to-gray-200 text-center px-6">
      {/* Single Building Picture */}
      <img
        src="building.jpg"
        alt="Building"
        className="w-96 h-64 rounded-xl shadow-lg mb-6 object-cover"
      />

      {/* Title */}
      <h1 className="text-5xl font-extrabold text-gray-800">
        Skyline Tower
      </h1>

      {/* Tagline */}
      <p className="text-lg text-gray-700 mt-4 max-w-2xl">
        A modern commercial and residential building designed with world-class
        architecture and facilities.
      </p>

      {/* Extra Text Section */}
      <div className="mt-10 max-w-xl text-gray-600 leading-relaxed">
        <h2 className="text-2xl font-semibold text-blue-700 mb-3">
          Key Features
        </h2>
        <p>
          🏢 20 Floors of Modern Offices <br />
          🏠 Luxury Apartments with Smart Living <br />
          🚗 Secure Underground Parking <br />
          🌳 Rooftop Garden & Fitness Center
        </p>
      </div>

      {/* Button */}
      <button className="mt-8 px-6 py-3 bg-blue-600 text-white rounded-xl shadow-md hover:bg-blue-700 hover:scale-105 transition">
        Explore More
      </button>

      {/* Footer */}
      <footer className="mt-12 text-gray-500 text-sm">
        © 2025 Skyline Tower. All rights reserved.
      </footer>
    </div>
  );
}
