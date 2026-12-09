
import { ArrowRight } from "lucide-react";

const categories = [
  { name: "Burgers", emoji: "🍔" },
  { name: "Pizza", emoji: "🍕" },
  { name: "Momos", emoji: "🥟" },
  { name: "Drinks", emoji: "🥤" },
];

export default function FoodCategories() {
  return (
    <section id="menu" className="bg-white md:py-16">
      <div className="max-w-7xl mx-auto px-5">

        <div className="flex items-end justify-between mb-7">
          <div>
           
            <h2 className="text-2xl md:text-3xl font-black text-gray-900 mt-2">
              What are you craving?
            </h2>
          </div>

          
        </div>

        <div className="grid grid-cols-4 gap-3 md:gap-6">
          {categories.map((category) => (
            <button
              key={category.name}
              className="bg-[#FFF9F2] hover:bg-orange-50 border border-orange-50 rounded-2xl md:rounded-3xl py-5 md:py-8 flex flex-col items-center gap-3 transition-all active:scale-95"
            >
              <span className="text-3xl md:text-5xl">{category.emoji}</span>
              <span className="text-[11px] md:text-sm font-bold text-gray-800">
                {category.name}
              </span>
            </button>
          ))}
        </div>

      </div>
    </section>
  );
}
