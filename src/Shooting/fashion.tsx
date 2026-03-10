import { Clock } from "@phosphor-icons/react";
export default function fashion() {
  const news = [
    {
      id: 1,
      title: "Rocket Lab will resume launches no sooner than",
      image: "https://images.unsplash.com/photo-1518770660439-4636190af475",
      date: "08.22.2020",
    },
    {
      id: 2,
      title: "Bitmex Restricts Ontario Residents as Mandated by",
      image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c",
      date: "08.22.2020",
    },
    {
      id: 3,
      title: "P2P Exchanges in Africa Pivot: Nigeria and Kenya",
      image: "https://images.unsplash.com/photo-1621761191319-c6fb62004040",
      date: "08.22.2020",
    },
    {
      id: 4,
      title: "The Bitcoin Network Now 7 Plants Worth of Power",
      image: "https://images.unsplash.com/photo-1601597111158-2fceff292cdc",
      date: "08.22.2020",
    },
  ];

  const trending = [
    {
      title: "Important to rate more liquidity",
      image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
      date: "08.22.2020",
    },
    {
      title: "Sounds like John got the Josh",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330",
      date: "08.22.2020",
    },
    {
      title: "Grayscale's and Bitcoin Trusts",
      image: "https://images.unsplash.com/photo-1518770660439-4636190af475",
      date: "08.22.2020",
    },
    {
      title: "Sounds like John got the Josh",
      image: "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e",
      date: "08.22.2020",
    },
  ];

  return (
    <div className="bg-gray-100 min-h-screen p-10">
      <div className="max-w-7xl mx-auto grid grid-cols-4 gap-6">

        {/* News Grid */}
        <div className="col-span-3 grid grid-cols-2 gap-6">

          {news.map((item) => (
            <div key={item.id} className="bg-white rounded-xl shadow hover:shadow-lg transition">

              <div className="relative">
                <img
                  src={item.image}
                  alt=""
                  className="h-52 w-full object-cover rounded-t-xl"
                />

                <div className="absolute bottom-3 left-3 bg-white px-4 py-1 rounded-full flex items-center text-sm shadow">
                  <Clock size={16} className="mr-2" />
                  {item.date}
                </div>
              </div>

              <div className="p-4">
                <h2 className="text-lg font-semibold text-gray-800">
                  {item.title}
                </h2>
              </div>
            </div>
          ))}

        </div>

        {/* Trending Sidebar */}

        <div className="bg-white rounded-xl p-5 shadow h-fit">

          <div className="flex justify-between items-center mb-5">
            <h2 className="text-lg font-semibold">Trending News</h2>

            <div className="flex gap-2 text-gray-500 cursor-pointer">
              <span>{"<"}</span>
              <span>{">"}</span>
            </div>
          </div>

          <div className="space-y-4">

            {trending.map((item, index) => (
              <div key={index} className="flex gap-3">

                <img
                  src={item.image}
                  alt=""
                  className="w-16 h-16 rounded object-cover"
                />

                <div>
                  <div className="flex items-center text-xs text-gray-500">
                    <Clock size={12} className="mr-1" />
                    {item.date}
                  </div>

                  <p className="text-sm font-medium text-gray-700">
                    {item.title}
                  </p>
                </div>

              </div>
            ))}

          </div>
        </div>

      </div>
    </div>
  );
}