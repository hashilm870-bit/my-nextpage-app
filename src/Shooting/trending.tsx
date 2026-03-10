export default function HeroSection() {
  return (
    <section className="bg-gray-100 py-10 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">

        {/* Trending News */}
        <div>
          <h2 className="text-lg font-semibold mb-4 text-black">Trending News</h2>

          <div className="space-y-4">
            <div className="relative rounded-xl overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1504674900247-0877df9cc836"
                alt=""
                className="h-40 w-full object-cover"
              />
              <div className="absolute bottom-0 bg-black/50 text-white p-3 text-sm">
                The FAA will test drone
              </div>
            </div>

            <div className="relative rounded-xl overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1524758631624-e2822e304c36"
                alt=""
                className="h-40 w-full object-cover"
              />
              <div className="absolute bottom-0 bg-black/50 text-white p-3 text-sm">
                Flight schedule and quarantine
              </div>
            </div>

            <div className="relative rounded-xl overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e"
                alt=""
                className="h-40 w-full object-cover"
              />
              <div className="absolute bottom-0 bg-black/50 text-white p-3 text-sm">
                Indore bags cleanest city
              </div>
            </div>
          </div>
        </div>

        {/* Latest News */}
        <div>
          <h2 className="text-lg font-semibold mb-4 text-black">Latest News</h2>

          <div className="space-y-4">
            {[
              "Himachal Pradesh rules allow tourists",
              "Online registration booking for Vaishno Devi",
              "Detecting technologies in airports this year",
              "Thailand makes mandatory for tourists",
            ].map((item, index) => (
              <div key={index} className="flex gap-3">
                <img
                  src="https://images.unsplash.com/photo-1492724441997-5dc865305da7"
                  className="w-16 h-16 object-cover rounded"
                  alt=""
                />
                <p className="text-sm text-gray-700">{item}</p>
              </div>
            ))}
          </div>
        </div>

        {/* What's New */}
        <div>
          <h2 className="text-lg font-semibold mb-4 text-black">What's new</h2>

          <img
            src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee"
            className="rounded-xl mb-3"
            alt=""
          />

          <span className="text-blue-600 text-sm font-medium">Tech</span>

          <h3 className="font-semibold mt-2 text-black">
            Uttarakhand’s Hemkund Sahib yatra to start from September 4
          </h3>

          <p className="text-sm text-gray-600 mt-2">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
            eiusmod tempor incididunt.
          </p>
        </div>

        {/* Join With Us */}
        <div>
          <h2 className="text-lg font-semibold mb-4 text-black">Join With Us</h2>

          <div className="space-y-4">
            <div className="flex justify-between items-center bg-white p-3 rounded-lg shadow">
              <span className="text-black">Facebook</span>
              <span className="text-sm text-gray-500">12,300</span>
            </div>

            <div className="flex justify-between items-center bg-white p-3 rounded-lg shadow">
              <span className="text-black"  >Twitter</span>
              <span className="text-sm text-gray-500">12,600</span>
            </div>

            <div className="flex justify-between items-center bg-white p-3 rounded-lg shadow">
              <span className="text-black">YouTube</span>
              <span className="text-sm text-gray-500">1,300</span>
            </div>

            <div className="flex justify-between items-center bg-white p-3 rounded-lg shadow">
              <span className="text-black">Instagram</span>
              <span className="text-sm text-gray-500">52,400</span>
            </div>
          </div>

          <div className="mt-6 bg-blue-500 text-white p-6 rounded-xl text-center">
            Place your Banner
          </div>
        </div>

      </div>
    </section>
  );
};