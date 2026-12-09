import { useNavigate } from "react-router-dom";
import { ShoppingBag, Utensils } from "lucide-react";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const navigate = useNavigate();
  const { totalItems } = useCart();

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md">
      <nav className="max-w-7xl mx-auto px-4 md:px-6 h-16 flex items-center justify-between">

        {/* Shop Name */}
        <button
          onClick={() => navigate("/")}
          className="flex items-center gap-2 text-left"
        >
          <div className="w-10 h-10 bg-orange-500 rounded-xl flex items-center justify-center text-white">
            <Utensils size={21} />
          </div>

          <h1 className="text-xl font-extrabold text-gray-900">
            SK<span className="text-orange-500"> Burger</span>
          </h1>
        </button>

        {/* Cart */}
        <button
          onClick={() => navigate("/cart")}
          className="relative h-10 px-4 flex items-center gap-2 rounded-xl bg-orange-50 text-orange-600 hover:bg-orange-100 transition-all active:scale-95"
        >
          <ShoppingBag size={21} />

          <span className="text-sm font-bold">Cart</span>

          {totalItems > 0 && (
            <span className="absolute -top-2 -right-2 min-w-5 h-5 px-1 bg-orange-500 text-white text-[10px] rounded-full flex items-center justify-center font-bold border-2 border-white">
              {totalItems > 99 ? "99+" : totalItems}
            </span>
          )}
        </button>

      </nav>
    </header>
  );
}