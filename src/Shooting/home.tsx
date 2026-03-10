export default function NewsHome() {
  return (
    <div className="bg-[#0f2a44] min-h-screen text-white">

      {/* Logo + Banner */}
      <div className="flex justify-between items-center px-10 py-6">
        <h1 className="text-3xl font-bold">
          <span className="text-yellow-400">NEXT</span>PAGE
        </h1>

        <div className="p-2 ">
          <img
            src="src/Shooting/New arrival.png"
            alt="news"
            className="rounded-xl w-72"
          />
        </div>
      </div>

      {/* Navbar */}
      <div className="bg-blue-600 px-10 py-4 flex justify-between items-center">
        <div className="flex gap-10">
          <span>HOME</span>
          <span>TRENDING NEWS</span>
          <span>LATEST NEWS</span>
          <span>NEWS GRID</span>
          <span>PRO VERSION</span>
        </div>

        <div className="bg-blue-700 px-4 py-2 rounded flex items-center gap-2">
          <input
            type="text"
            placeholder="Search For"
            className="bg-transparent outline-none placeholder-white"
          />
          🔍
        </div>
      </div>

      {/* Hero Section */}
      <div className="px-10 py-16 grid md:grid-cols-2 gap-12 items-center">

        <div className="bg-yellow-400 p-3 rounded-xl">
          <img
            src="src/Shooting/Shooting.png"
            alt="news"
            className="rounded-xl w-full"
          />
        </div>

        <div>
          <span className="bg-blue-500 px-4 py-1 rounded text-sm">Tech</span>

          <p className="mt-3 text-gray-300 text-sm">08.22.2020</p>

          <h2 className="text-4xl font-bold mt-4 leading-snug">
            ReZoom outage left some people locked out.
          </h2>

          <p className="text-gray-300 mt-4">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit,
            sed do eiusmod tempor incididunt ut labore.
          </p>

          <button className="mt-6 bg-gray-600 px-6 py-3 rounded">
            Read More
          </button>
        </div>
      </div>

      {/* Tech News Cards */}
      <div className="px-10 py-16 grid md:grid-cols-2 lg:grid-cols-4 gap-10">

        {/* Card 1 */}
        <div>
          <img
            src="src/Shooting/Tech1.png"
            alt="Tech"
            className="rounded-lg mb-4 hover:scale-105 transition-transform duration-300"
          />
          <span className="bg-blue-500 px-3 py-1 rounded text-sm">Tech</span>
          <h2 className="mt-3 font-semibold">
            The FAA will test drone detecting technologies in airports this year
          </h2>
          <p className="text-gray-300 text-sm mt-2">08.22.2020</p>
        </div>

        {/* Card 2 */}
        <div>
          <img
            src="src/Shooting/Food 1.png"
            alt="Tech"
            className="rounded-lg mb-4 hover:scale-105 transition-transform duration-300"
          />
          <span className="bg-orange-500 px-3 py-1 rounded text-sm">Food</span>
          <h2 className="mt-3 font-semibold">
            Rocket Lab will resume launches no sooner than August 27th
          </h2>
          <p className="text-gray-300 text-sm mt-2">08.22.2020</p>
        </div>

        {/* Card 3 */}
        <div>
          <img 
            src="src/Shooting/Tech 2.png"
            alt="Tech"
            className="rounded-lg mb-4 hover:scale-105 transition-transform duration-300"
          />
          <span className="bg-blue-500 px-3 py-1 rounded text-sm">Tech</span>
          <h2 className="mt-3 font-semibold">
            Google Drive flaw may attackers fool you into install malware
          </h2>
          <p className="text-gray-300 text-sm mt-2">08.22.2020</p>
        </div>

        {/* Card 4 */}
        <div>
          <img
            src="src/Shooting/Food 2.png"
            alt="Tech"
            className="rounded-lg mb-4 hover:scale-105 transition-transform duration-300"
          />
          <span className="bg-orange-500 px-3 py-1 rounded text-sm">Food</span>
          <h2 className="mt-3 font-semibold">
            TikTok will sue the US over threatened ban
          </h2>
          <p className="text-gray-300 text-sm mt-2">08.22.2020</p>
        </div>

      </div>
    </div>
  );
}