import {
  FaFacebookF,
  FaYoutube,
  FaTiktok,
  FaTelegram
} from "react-icons/fa6";
import image from "./assets/image.png";

const links = [
  {
    name: "ចនឌារលេខ១-គីម - RMA Cambodia PLC",
    icon: <FaFacebookF />,
    url: "https://www.facebook.com/JohnDeereKim",
    color: "bg-blue-600",
  },
  {
    name: "គីម ជំនួយទិញលក់",
    icon: <FaFacebookF />,
    url: "https://www.facebook.com/Kimtinhlok",
    color: "bg-blue-600",
  },
  {
    name: "JD Cambodia",
    icon: <FaFacebookF />,
    url: "https://www.facebook.com/khsaletractor",
    color: "bg-blue-600",
  },
  {
    name: "Kim Oir YouTube",
    icon: <FaYoutube />,
    url: "https://www.youtube.com/@kimoir2025",
    color: "bg-red-600",
  },
  {
    name: "គីម​ ជំនួយទិញលក់ YouTube",
    icon: <FaYoutube />,
    url: "https://www.youtube.com/@KimRavy-t2v",
    color: "bg-red-600",
  },
  {
    name: "Kim Oir TikTok",
    icon: <FaTiktok />,
    url: "https://www.tiktok.com/@kimjd101?_r=1&_t=ZS-986neuAz6mW",
    color: "bg-black",
  },
  {
    name: "ចនឌារលេខ១-គីម TikTok",
    icon: <FaTiktok />,
    url: "https://www.tiktok.com/@johndeereno.1_kim?_r=1&_t=ZS-986nYxmVZK5",
    color: "bg-black",
  },
  {
    name: "គីម ជំនួយទិញលក់ TikTok",
    icon: <FaTiktok />,
    url: "https://www.tiktok.com/@jomnuytinhlok2426?_r=1&_t=ZS-986neB9rsbx",
    color: "bg-black",
  },
  {
    name: "JD Cambodia TikTok",
    icon: <FaTiktok />,
    url: "https://www.tiktok.com/@kh.sale.tractor?_r=1&_t=ZS-988XFYujtfp",
    color: "bg-black",
  },
  {
    name: "Kim Oir Telegram",
    icon: <FaTelegram />,
    url: "https://t.me/Kim0974894040",
    color: "bg-sky-500",
  },
];

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#367C2B] via-[#2f6f25] to-[#183d12] flex justify-center px-4 py-6 sm:px-6 md:px-8 lg:px-10">
      <div
        className="
          w-full
          max-w-md
          sm:max-w-lg
          md:max-w-xl
          lg:max-w-2xl
          xl:max-w-2xl
          bg-white
          rounded-3xl
          shadow-2xl
          overflow-hidden
        "
      >
        {/* Header */}
        <div className="bg-[#367C2B] px-6 py-8 sm:px-8 sm:py-10 text-center">
          <div
            className="
              mx-auto
              w-24 h-24
              sm:w-28 sm:h-28
              md:w-36 md:h-36
              rounded-full
              border-4
              border-[#FFDE00]
              overflow-hidden
              shadow-xl
            "
          >
            <img
              src={image}
              alt="Kim Oir"
              className="w-full h-full object-cover"
            />
          </div>

          <h1 className="mt-5 text-2xl sm:text-3xl md:text-4xl font-bold text-white">
            John Deere Cambodia
          </h1>

          <p className="mt-2 text-sm sm:text-base md:text-lg text-green-100">
            Kim Oir Social Media Links
          </p>
        </div>

        {/* Social Links */}
        <div className="p-4 sm:p-5 md:p-6 space-y-3 sm:space-y-4">
          {links.map((item, index) => (
            <a
              key={index}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`
                ${item.color}
                flex
                items-center
                gap-3
                sm:gap-4
                rounded-2xl
                px-4
                py-3
                sm:px-5
                sm:py-4
                md:px-6
                md:py-5
                text-white
                transition-all
                duration-300
                hover:scale-[1.02]
                hover:shadow-xl
                active:scale-95
              `}
            >
              <div
                className="
                  flex
                  h-11 w-11
                  sm:h-12 sm:w-12
                  md:h-14 md:w-14
                  items-center
                  justify-center
                  rounded-full
                  bg-white/20
                  text-lg
                  sm:text-xl
                  md:text-2xl
                  flex-shrink-0
                "
              >
                {item.icon}
              </div>

              <span
                className="
                  flex-1
                  text-sm
                  sm:text-base
                  md:text-lg
                  font-semibold
                  leading-snug
                  break-words
                "
              >
                {item.name}
              </span>
            </a>
          ))}
        </div>

        {/* Footer */}
        <div className="border-t bg-gray-50 py-4 sm:py-5 text-center">
          <p className="text-xs sm:text-sm text-gray-500">
            © 2026 John Deere Cambodia
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;