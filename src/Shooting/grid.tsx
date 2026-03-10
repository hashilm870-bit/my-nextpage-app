import { BsClock } from "react-icons/bs";

export default function NewsGrid() {

    const news = [
        {
            title: "Why Are the Offspring of Older",
            image: "https://images.unsplash.com/photo-1505842465776-3bfd1882c4d2",
            tag: "Tech"
        },
        {
            title: "People Who Eat a Late Dinner May",
            image: "https://images.unsplash.com/photo-1519681393784-d120267933ba",
            tag: "Tech"
        },
        {
            title: "Kids eat more calories in",
            image: "https://images.unsplash.com/photo-1511512578047-dfb367046420",
            tag: "Tech"
        },
        {
            title: "The FAA will test drone",
            image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
            tag: "Tech"
        },
        {
            title: "Lifting Weights Makes Your Nervous",
            image: "https://images.unsplash.com/photo-1498837167922-ddd27525d352",
            tag: "Tech"
        },
        {
            title: "New, Remote Weight-Loss Method",
            image: "https://images.unsplash.com/photo-1519183071298-a2962eadc7b0",
            tag: "Tech"
        },
        {
            title: "Social Connection Boosts Fitness App",
            image: "https://images.unsplash.com/photo-1517841905240-472988babdf9",
            tag: "Tech"
        },
        {
            title: "Internet For Things – New results",
            image: "https://images.unsplash.com/photo-1518770660439-4636190af475",
            tag: "Tech"
        }
    ];

    return (

        <div className="bg-gray-100 py-12">

            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

                {news.map((item, index) => (

                    <div key={index} className="relative rounded-xl overflow-hidden group cursor-pointer">

                        <img
                            src={item.image}
                            alt=""
                            className="w-full h-[240px] object-cover group-hover:scale-110 transition duration-500"
                        />

                        {/* overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>

                        {/* content */}
                        <div className="absolute bottom-4 left-4 right-4 text-white">

                            <span className="bg-purple-600 text-sm px-3 py-1 rounded-md">
                                {item.tag}
                            </span>

                            <div className="flex items-center text-sm mt-3">
                                <BsClock className="mr-2" />
                                08.22.2020
                            </div>

                            <h3 className="mt-2 font-semibold text-lg leading-snug">
                                {item.title}
                            </h3>

                        </div>

                    </div>

                ))}

            </div>

        </div>

    );
}