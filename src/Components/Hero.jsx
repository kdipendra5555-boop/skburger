import { useEffect, useState } from "react";
import { ShoppingBag } from "lucide-react";

const foodImages = [
  {
    name: "Cheesy Burger",
    label: "OUR SPECIAL",
    image:
      "https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=1000",
  },
  {
    name: "Delicious Pizza",
    label: "FRESHLY BAKED",
    image:
      "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=1000",
  },
  {
    name: "Crispy Fries",
    label: "CRUNCHY & TASTY",
    image:
      "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=1000",
  },
  {
    name: "Fresh Sandwich",
    label: "MADE WITH LOVE",
    image:
      "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=1000",
  },
  {
    name: "Delicious Pasta",
    label: "CHEF'S SPECIAL",
    image:
      "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=1000",
  },
];

export default function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % foodImages.length);
    }, 3500);

    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="home"
      className="w-full max-w-7xl mx-auto px-4 md:px-5 pt-2 pb-0"
    >
      <div className="w-full">

        {/* Image Slider */}
        <div className="relative overflow-hidden rounded-xl md:rounded-2xl aspect-[1.8/1] md:aspect-[2.8/1] bg-orange-50">

          {foodImages.map((food, index) => (
            <div
              key={food.name}
              className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
                activeIndex === index
                  ? "opacity-100 scale-100"
                  : "opacity-0 scale-105"
              }`}
            >
              <img
                src={food.image}
                alt={food.name}
                className="w-full h-full object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

              <div className="absolute bottom-4 left-4 right-4 md:bottom-6 md:left-7 flex items-end justify-between">

                <div className="text-white">
                  <p className="text-[9px] md:text-xs font-bold tracking-widest text-white/80">
                    {food.label}
                  </p>

                  <h3 className="text-lg md:text-3xl font-black mt-1">
                    {food.name}
                  </h3>
                </div>

                <div className="bg-white rounded-lg md:rounded-xl p-2 md:p-3 shadow-lg">
                  <ShoppingBag
                    className="text-orange-500"
                    size={20}
                  />
                </div>

              </div>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}