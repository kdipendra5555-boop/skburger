const getCategoryEmoji = (category) => {
  const name = category.toLowerCase();

  if (name.includes("burger")) return "🍔";
  if (name.includes("pizza")) return "🍕";
  if (name.includes("momo")) return "🥟";
  if (name.includes("drink")) return "🥤";
  if (name.includes("beverage")) return "🥤";
  if (name.includes("sandwich")) return "🥪";
  if (name.includes("fries")) return "🍟";
  if (name.includes("dessert")) return "🍰";
  if (name.includes("coffee")) return "☕";
  if (name.includes("cake")) return "🍰";

  return "🍽️";
};

export default function MenuCategories({
  categories,
  activeCategory,
  setActiveCategory,
}) {
  const allCategories = ["All", ...categories];

  return (
    <div className="mb-8">

      <div className="grid grid-cols-5 gap-2 md:gap-4">

        {allCategories.map((category) => {
          const isActive = activeCategory === category;

          return (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`rounded-xl md:rounded-2xl py-3 md:py-5 px-1 flex flex-col items-center justify-center gap-1.5 border transition-all duration-300 active:scale-95 ${
                isActive
                  ? "bg-orange-500 border-orange-500 shadow-md shadow-orange-100"
                  : "bg-[#FFF9F2] border-orange-50 hover:bg-orange-50"
              }`}
            >
              <span className="text-xl md:text-3xl">
                {category === "All"
                  ? "🍽️"
                  : getCategoryEmoji(category)}
              </span>

              <span
                className={`text-[9px] sm:text-[11px] md:text-sm font-bold text-center leading-tight ${
                  isActive ? "text-white" : "text-gray-800"
                }`}
              >
                {category === "All" ? "All Items" : category}
              </span>

            </button>
          );
        })}

      </div>

    </div>
  );
}