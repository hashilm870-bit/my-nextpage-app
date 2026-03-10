import { FaFacebookF, FaTwitter, FaYoutube, FaInstagram, FaGooglePlusG } from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";
import { IoCall, IoMail } from "react-icons/io5";
import { BsClock } from "react-icons/bs";

export default function Footer() {
  return (
    <footer className="bg-[#132f57] text-white pt-16 pb-6">

      <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-10 px-6">

        {/* ABOUT US */}
        <div>
          <h2 className="text-xl font-bold mb-4">ABOUT US</h2>

          <p className="text-gray-300 leading-7">
            Consectetur adipiscing elit, sed do eiusmod tempor incididunt ut
            labore et dolore magna aliqua. Quis ipsum ultrices gravida.
            Risus commodo viverra maecenas accumsan lacus vel facilisis.
          </p>

          <div className="flex gap-3 mt-6">

            <div className="bg-blue-500 p-3 rounded-full cursor-pointer">
              <FaFacebookF />
            </div>

            <div className="bg-sky-400 p-3 rounded-full cursor-pointer">
              <FaTwitter />
            </div>

            <div className="bg-red-500 p-3 rounded-full cursor-pointer">
              <FaYoutube />
            </div>

            <div className="bg-purple-500 p-3 rounded-full cursor-pointer">
              <FaInstagram />
            </div>

            <div className="bg-orange-500 p-3 rounded-full cursor-pointer">
              <FaGooglePlusG />
            </div>

          </div>
        </div>

        {/* TAGS */}

        <div>
          <h2 className="text-xl font-bold mb-4">TAGS</h2>

          <div className="flex flex-wrap gap-3">

            {[
              "Consectetur",
              "Video",
              "App",
              "Food",
              "Game",
              "Internet",
              "Phones",
              "Development",
              "Video",
              "Game",
              "Gadgets",
            ].map((tag, index) => (
              <span
                key={index}
                className="border border-gray-400 px-3 py-2 text-sm hover:bg-white hover:text-black cursor-pointer"
              >
                {tag}
              </span>
            ))}

          </div>
        </div>

        {/* CONTACTS */}

        <div>
          <h2 className="text-xl font-bold mb-4">CONTACTS</h2>

          <div className="space-y-4 text-gray-300">

            <div className="flex items-start gap-3">
              <FaLocationDot className="mt-1" />
              <p>
                829 Cabell Avenue Arlington,<br />
                VA 22202
              </p>
            </div>

            <div className="flex items-center gap-3">
              <IoCall />
              <p>+088 012121240</p>
            </div>

            <div className="flex items-center gap-3">
              <IoMail />
              <p>
                info@website.com <br />
                support@mail.com
              </p>
            </div>

          </div>
        </div>

        {/* POPULAR NEWS */}

        <div>
          <h2 className="text-xl font-bold mb-4">POPULAR NEWS</h2>

          <div className="space-y-5">

            <div className="flex gap-3">
              <img
                src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee"
                alt=""
                className="w-16 h-16 object-cover rounded"
              />

              <div>
                <div className="flex items-center text-sm text-gray-400">
                  <BsClock className="mr-2" />
                  08.22.2020
                </div>

                <p className="text-sm">
                  Himachal Pradesh rules in order to allow tourists
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <img
                src="https://images.unsplash.com/photo-1494790108377-be9c29b29330"
                alt=""
                className="w-16 h-16 object-cover rounded"
              />

              <div>
                <div className="flex items-center text-sm text-gray-400">
                  <BsClock className="mr-2" />
                  08.22.2020
                </div>

                <p className="text-sm">
                  Himachal Pradesh rules in order to allow tourists
                </p>
              </div>
            </div>

          </div>
        </div>

      </div>

      {/* bottom line */}

      <div className="border-t border-gray-500 mt-10 pt-6 text-center text-gray-300">

        <div className="flex justify-center gap-4 mb-3 flex-wrap">
          <a href="#">About</a>
          <span>|</span>
          <a href="#">Terms & Conditions</a>
          <span>|</span>
          <a href="#">Privacy Policy</a>
          <span>|</span>
          <a href="#">Contact</a>
        </div>

        <p>Copyright ©2021 SolverWp</p>

      </div>

      {/* Scroll Top Button */}

      <button className="fixed bottom-6 right-6 bg-blue-500 p-3 rounded text-white">
        ↑
      </button>

    </footer>
  );
}