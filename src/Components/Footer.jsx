import {
  MapPin,
  Phone,
  ArrowUpRight,
  Utensils,
  Heart,
  ChevronRight,
} from "lucide-react";

import { FaInstagram, FaWhatsapp } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

export default function Footer() {
  const navigate = useNavigate();

  const WHATSAPP_NUMBER = "919918175651";
  const INSTAGRAM_USERNAME = "YOUR_USERNAME";

  const footerLinks = [
    { name: "Home", link: "/" },
    { name: "Our Menu", link: "/#food-menu" },
    { name: "My Cart", link: "/cart" },
  ];

  const specialities = [
    "Classic Burgers",
    "Cheese Burgers",
    "French Fries",
    "Loaded Fries",
    "Sandwiches",
  ];

  const handleNavigation = (link) => {
    if (link.includes("#")) {
      const sectionId = link.split("#")[1];

      if (window.location.pathname !== "/") {
        navigate("/");

        setTimeout(() => {
          document.getElementById(sectionId)?.scrollIntoView({
            behavior: "smooth",
          });
        }, 300);
      } else {
        document.getElementById(sectionId)?.scrollIntoView({
          behavior: "smooth",
        });
      }
    } else {
      navigate(link);
    }
  };

  return (
    <footer className="relative bg-[#171717] text-white overflow-hidden">

      {/* Background Decoration */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-orange-500/5 blur-[100px] rounded-full pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-5 md:px-8">

        {/* Top CTA */}
        <div className="py-10 md:py-14 border-b border-white/10">

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">

            <div>
              <span className="text-orange-500 text-xs font-bold tracking-[3px] uppercase">
                Good Food. Good Mood.
              </span>

              <h2 className="text-3xl md:text-5xl font-black mt-3 leading-tight">
                Cravings?
                <span className="text-orange-500">
                  {" "}We've got you.
                </span>
              </h2>

              <p className="text-gray-400 text-sm md:text-base mt-3">
                Fresh burgers and crispy fries are just a click away.
              </p>
            </div>

            <button
              onClick={() => navigate("/")}
              className="group flex items-center justify-center gap-3 bg-orange-500 hover:bg-orange-600 text-white px-6 py-3.5 rounded-xl font-bold text-sm transition-all duration-300 active:scale-95"
            >
              Explore Menu

              <ArrowUpRight
                size={19}
                className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
              />
            </button>

          </div>

        </div>

        {/* Main Footer */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-10 md:gap-x-10 py-12 md:py-16">

          {/* Brand */}
          <div className="col-span-2 lg:col-span-1">

            <button
              onClick={() => navigate("/")}
              className="flex items-center gap-3 text-left"
            >
              <div className="w-11 h-11 rounded-xl bg-orange-500 flex items-center justify-center">
                <Utensils size={23} />
              </div>

              <div>
                <h2 className="text-2xl font-black">
                  SK <span className="text-orange-500">Burger</span>
                </h2>

                <p className="text-[10px] text-gray-500 font-bold tracking-[3px] uppercase">
                  Burger & Fries
                </p>
              </div>
            </button>

            <p className="text-sm text-gray-400 leading-7 mt-5 max-w-xs">
              Serving happiness, one bite at a time.
              Freshly prepared burgers, crispy fries and
              delicious flavours made for every craving.
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-3 mt-6">

              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-300 hover:bg-green-500 hover:border-green-500 hover:text-white transition-all"
              >
                <FaWhatsapp size={20} />
              </a>

              <a
                href={`https://instagram.com/${INSTAGRAM_USERNAME}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-300 hover:bg-pink-600 hover:border-pink-600 hover:text-white transition-all"
              >
                <FaInstagram size={19} />
              </a>

            </div>

          </div>

          {/* Quick Links */}
          <div>

            <h3 className="text-sm font-extrabold uppercase tracking-wider mb-6">
              Quick Links
            </h3>

            <ul className="space-y-4">

              {footerLinks.map((item) => (
                <li key={item.name}>
                  <button
                    onClick={() => handleNavigation(item.link)}
                    className="group flex items-center gap-1.5 text-sm text-gray-400 hover:text-orange-500 transition-colors"
                  >
                    <ChevronRight
                      size={14}
                      className="text-orange-500 group-hover:translate-x-1 transition-transform"
                    />

                    {item.name}
                  </button>
                </li>
              ))}

            </ul>

          </div>

          {/* Specialities */}
          <div>

            <h3 className="text-sm font-extrabold uppercase tracking-wider mb-6">
              Specialities
            </h3>

            <ul className="space-y-4">

              {specialities.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2 text-sm text-gray-400"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-orange-500 shrink-0" />

                  {item}
                </li>
              ))}

            </ul>

          </div>

          {/* Contact */}
          <div>

            <h3 className="text-sm font-extrabold uppercase tracking-wider mb-6">
              Get In Touch
            </h3>

            <div className="space-y-5">

              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 group"
              >
                <div className="w-9 h-9 shrink-0 rounded-lg bg-white/5 flex items-center justify-center text-orange-500 group-hover:bg-green-500 group-hover:text-white transition">
                  <Phone size={17} />
                </div>

                <div>
                  <p className="text-xs text-gray-500 mb-1">
                    Contact Number
                  </p>

                  <p className="text-sm text-gray-300 group-hover:text-orange-500 transition">
                    Contact our outlet
                  </p>
                </div>
              </a>

              <div className="flex items-start gap-3">

                <div className="w-9 h-9 shrink-0 rounded-lg bg-white/5 flex items-center justify-center text-orange-500">
                  <MapPin size={17} />
                </div>

                <div>
                  <p className="text-xs text-gray-500 mb-1">
                    Our Location
                  </p>

                  <p className="text-sm text-gray-300 leading-6">
                    Visit our outlet and enjoy delicious food.
                  </p>
                </div>

              </div>

            </div>

            

          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 py-7">

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">

            <p className="text-xs text-gray-500 text-center">
              © {new Date().getFullYear()} SK Burger & Fries.
              All rights reserved.
            </p>

            <p className="flex items-center gap-1.5 text-xs text-gray-500">
              Made with

              <Heart
                size={13}
                className="text-orange-500 fill-orange-500"
              />

              for food lovers.
            </p>

            <button
              onClick={() =>
                window.scrollTo({
                  top: 0,
                  behavior: "smooth",
                })
              }
              className="text-xs font-bold text-gray-400 hover:text-orange-500 transition"
            >
              Back to top ↑
            </button>

          </div>

        </div>

      </div>

    </footer>
  );
}