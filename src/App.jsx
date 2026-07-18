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
    <div className="min-h-screen bg-gradient-to-br from-[#367C2B] via-[#2f6f25] to-[#183d12] py-8 px-4">
      <div
        className="
          w-full
          mx-auto
          rounded-3xl
          bg-white
          shadow-2xl
          overflow-hidden

          max-w-[95%]
          sm:max-w-[90%]
          md:max-w-[750px]
          lg:max-w-[650px]
          xl:max-w-[650px]
        "
      >
        {/* Header */}
        <div className="bg-[#367C2B] text-center px-6 py-8 md:px-8 md:py-10">
          <div
            className="
              mx-auto
              w-24 h-24
              sm:w-28 sm:h-28
              md:w-36 md:h-36
              rounded-full
              overflow-hidden
              border-4
              border-[#FFDE00]
              shadow-lg
            "
          >
            <img
              src={image}
              alt="Kim Oir"
              className="w-full h-full object-cover"
            />
          </div>

          <h1 className="mt-5 font-bold text-white text-2xl sm:text-3xl md:text-4xl">
            John Deere Cambodia
          </h1>

          <p className="mt-2 text-green-100 text-sm sm:text-base md:text-lg">
            Kim Oir Social Media Links
          </p>
        </div>

        {/* Links */}
        <div className="p-4 md:p-6 space-y-4">
          {links.map((item, index) => (
            <a
              key={index}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`
                ${item.color}
                w-full
                flex
                items-center
                gap-4
                rounded-2xl
                px-4
                py-4
                md:px-6
                md:py-5
                text-white
                transition-all
                duration-300
                hover:-translate-y-1
                hover:shadow-xl
                active:scale-95
              `}
            >
              <div
                className="
                  flex-shrink-0
                  flex
                  items-center
                  justify-center
                  w-11 h-11
                  md:w-14 md:h-14
                  rounded-full
                  bg-white/20
                  text-lg
                  md:text-2xl
                "
              >
                {item.icon}
              </div>

              <span
                className="
                  flex-1
                  text-left
                  font-semibold
                  text-sm
                  sm:text-base
                  md:text-lg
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
        <div className="border-t bg-gray-50 py-5 text-center">
          <p className="text-xs sm:text-sm text-gray-500">
            © 2026 John Deere Cambodia
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;