
import { useEffect, useState } from "react";
import { Star, Plus } from "lucide-react";

import MenuCategories from "./MenuCategories";
import { getFoodItems } from "../services/foodService";
import { useCart } from "../context/CartContext";

export default function FoodMenu() {
  const [foods, setFoods] = useState([]);
  const [activeCategory, setActiveCategory] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const { addToCart, cart } = useCart();

  useEffect(() => {
    const loadFoods = async () => {
      try {
        setLoading(true);

        const data = await getFoodItems();

        setFoods(data);
        setError("");
      } catch (err) {
        console.error("Food loading error:", err);
        setError("Unable to load food menu.");
      } finally {
        setLoading(false);
      }
    };

    loadFoods();
  }, []);

  const categories = [
    ...new Set(foods.map((food) => food.category).filter(Boolean)),
  ];

  const filteredFoods =
    activeCategory === "All"
      ? foods
      : foods.filter(
          (food) => food.category === activeCategory
        );

  return (
    <section
  id="food-menu"
  className="bg-[#FFFDF8] pt-4 pb-12 md:pt-8 md:pb-16"
>
      <div className="max-w-7xl mx-auto px-5">

        <div className="mb-8">

          <h2 className="text-3xl md:text-4xl font-black text-gray-900 mt-2">
            What's your craving today?
          </h2>
        </div>

        <MenuCategories
          categories={categories}
          activeCategory={activeCategory}
          setActiveCategory={setActiveCategory}
        />

        {loading && (
          <div className="text-center py-16 text-gray-500">
            Loading delicious food...
          </div>
        )}

        {!loading && error && (
          <div className="text-center py-16 text-red-500">
            {error}
          </div>
        )}

        {!loading && !error && (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">

            {filteredFoods.map((food) => {
              const cartItem = cart.find(
                (item) => String(item.id) === String(food.id)
              );

              return (
                <div
                  key={food.id}
                  className="bg-white rounded-2xl md:rounded-3xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                >

                  <div className="relative aspect-[1.15/1] overflow-hidden bg-orange-50">

                    <img
                      src={food.image}
                      alt={food.name}
                      loading="lazy"
                      className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                    />

                    <div className="absolute top-3 left-3 bg-white rounded-md p-1.5 shadow-sm">
                      <div
                        className={`w-3 h-3 border flex items-center justify-center ${
                          food.veg
                            ? "border-green-600"
                            : "border-red-600"
                        }`}
                      >
                        <div
                          className={`w-1.5 h-1.5 rounded-full ${
                            food.veg ? "bg-green-600" : "bg-red-600"
                          }`}
                        />
                      </div>
                    </div>

                    <div className="absolute bottom-3 right-3 bg-white px-2 py-1 rounded-lg flex items-center gap-1 shadow-md">
                      <Star
                        size={12}
                        fill="#F59E0B"
                        className="text-yellow-500"
                      />
                      <span className="text-xs font-bold text-gray-800">
                        {food.rating}
                      </span>
                    </div>

                  </div>

                  <div className="p-3 md:p-4">

                    <h3 className="text-sm md:text-base font-extrabold text-gray-900 line-clamp-1">
                      {food.name}
                    </h3>

                    <p className="text-[10px] md:text-xs text-gray-400 mt-2 leading-5 line-clamp-2">
                      {food.description}
                    </p>

                    <div className="flex items-center justify-between mt-4">

                      <span className="text-lg md:text-xl font-black text-gray-900">
                        ₹{food.price}
                      </span>

                      <button
                        onClick={() => addToCart(food)}
                        className={`${
                          cartItem
                            ? "bg-green-600 hover:bg-green-700"
                            : "bg-orange-500 hover:bg-orange-600"
                        } text-white min-w-10 h-10 px-3 rounded-xl flex items-center justify-center gap-2 shadow-md active:scale-90 transition-all`}
                      >
                        <Plus size={18} />
                        {cartItem && (
                          <span className="text-sm font-bold">
                            {cartItem.quantity}
                          </span>
                        )}
                      </button>

                    </div>

                  </div>

                </div>
              );
            })}

          </div>
        )}

        {!loading && !error && filteredFoods.length === 0 && (
          <div className="text-center py-16 text-gray-400">
            No food items found.
          </div>
        )}

      </div>
    </section>
  );
}