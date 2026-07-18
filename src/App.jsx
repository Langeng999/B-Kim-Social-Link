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
    <div className="min-h-screen bg-gradient-to-br from-[#367C2B] via-[#2f6f25] to-[#183d12] flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-md rounded-3xl bg-white shadow-2xl overflow-hidden">

        {/* Header */}
        <div className="bg-[#367C2B] px-6 py-8 text-center">

          <div className="mx-auto w-28 h-28 sm:w-32 sm:h-32 rounded-full border-4 border-[#FFDE00] overflow-hidden shadow-xl">
            <img
              src={image}
              alt="Kim Oir"
              className="w-full h-full object-cover"
            />
          </div>

          <h1 className="mt-5 text-2xl sm:text-3xl font-bold text-white">
            John Deere Cambodia
          </h1>

          <p className="mt-2 text-sm sm:text-base text-green-100">
            Kim Oir Social Media Links
          </p>
        </div>

        {/* Social Links */}
        <div className="p-5 space-y-4">
          {links.map((item, index) => (
            <a
              key={index}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`${item.color} flex items-center gap-4 rounded-2xl px-5 py-4 text-white transition-all duration-300 hover:scale-[1.03] hover:shadow-xl active:scale-95`}
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/20 text-xl flex-shrink-0">
                {item.icon}
              </div>

              <span className="text-sm sm:text-base font-semibold leading-snug">
                {item.name}
              </span>
            </a>
          ))}
        </div>

        {/* Footer */}
        <div className="border-t bg-gray-50 py-4 text-center">
          <p className="text-sm text-gray-500">
            © 2026 John Deere Cambodia
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;