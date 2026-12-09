import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

import {
  Plus,
  Minus,
  Trash2,
  ShoppingBag,
  ArrowLeft,
  MessageCircle,
  MapPin,
  User,
  Phone,
} from "lucide-react";

// Apna business WhatsApp number add karo
// Example: 919876543210
const WHATSAPP_NUMBER = "919918175651";

export default function Cart() {
  const {
    cart,
    customer,
    setCustomer,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    totalPrice,
  } = useCart();

  const navigate = useNavigate();

  // Customer details update
  const handleChange = (e) => {
    const { name, value } = e.target;

    setCustomer((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Place order on WhatsApp
  const placeOrder = () => {
    if (cart.length === 0) {
      alert("Your cart is empty.");
      return;
    }

    if (!customer.name.trim()) {
      alert("Please enter your name.");
      return;
    }

    if (!/^[6-9]\d{9}$/.test(customer.phone)) {
      alert("Please enter a valid 10-digit mobile number.");
      return;
    }

    if (!customer.address.trim()) {
      alert("Please enter your delivery address.");
      return;
    }

    if (!/^91[6-9]\d{9}$/.test(WHATSAPP_NUMBER)) {
      alert("Please configure your business WhatsApp number in Cart.jsx.");
      return;
    }

    const orderId = `FR${Date.now().toString().slice(-8)}`;

    const orderItems = cart
      .map(
        (item, index) =>
          `${index + 1}. ${item.name}
   Quantity: ${item.quantity}
   Price: ₹${item.price}
   Subtotal: ₹${Number(item.price) * item.quantity}`
      )
      .join("\n\n");

    const totalItems = cart.reduce(
      (sum, item) => sum + item.quantity,
      0
    );

    const message = `
🍔 *NEW FOOD ORDER*
━━━━━━━━━━━━━━━━━━

🧾 *Order ID:* ${orderId}

👤 *CUSTOMER DETAILS*

Name: ${customer.name}
Phone: ${customer.phone}

📍 *DELIVERY ADDRESS*

${customer.address}

🍟 *ORDER ITEMS*
━━━━━━━━━━━━━━━━━━

${orderItems}

━━━━━━━━━━━━━━━━━━
🛒 Total Items: ${totalItems}
💰 *Total Amount: ₹${totalPrice}*

━━━━━━━━━━━━━━━━━━

Please confirm my order.

Thank you! ❤️
`;

    // Save order locally before opening WhatsApp
    const order = {
      orderId,
      customer,
      items: cart,
      totalItems,
      totalPrice,
      createdAt: new Date().toISOString(),
      status: "Pending",
    };

    try {
      const previousOrders = JSON.parse(
        localStorage.getItem("foodrush_orders") || "[]"
      );

      localStorage.setItem(
        "foodrush_orders",
        JSON.stringify([order, ...previousOrders])
      );
    } catch (error) {
      console.error("Order saving error:", error);
      alert("Unable to save your order locally.");
      return;
    }

    const whatsappURL =
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, "_blank", "noopener,noreferrer");
  };

  return (
    <section className="min-h-screen bg-[#FFFDF8] py-10 px-4 md:px-5">

      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <div className="flex items-center gap-3 mb-8">

          <button
            onClick={() => navigate("/")}
            className="w-10 h-10 rounded-xl bg-white border border-gray-100 flex items-center justify-center"
          >
            <ArrowLeft size={20} />
          </button>

          <div>
            <h1 className="text-2xl md:text-3xl font-black text-gray-900">
              My Cart
            </h1>

            <p className="text-sm text-gray-500">
              Review your delicious order
            </p>
          </div>

        </div>

        {cart.length === 0 ? (

          /* Empty Cart */
          <div className="text-center py-20 bg-white rounded-3xl border border-gray-100">

            <ShoppingBag
              size={55}
              className="mx-auto text-gray-300"
            />

            <h2 className="text-xl font-bold mt-5">
              Your cart is empty
            </h2>

            <p className="text-gray-400 mt-2">
              Add some delicious food to get started.
            </p>

            <button
              onClick={() => navigate("/")}
              className="mt-6 bg-orange-500 text-white px-6 py-3 rounded-xl font-bold hover:bg-orange-600 transition"
            >
              Explore Menu
            </button>

          </div>

        ) : (

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">

              <h2 className="font-bold text-gray-800 text-lg">
                Order Items ({cart.length})
              </h2>

              {cart.map((item) => (

                <div
                  key={item.id}
                  className="bg-white rounded-2xl p-4 flex gap-3 md:gap-4 items-center border border-gray-100 shadow-sm"
                >

                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-20 h-20 md:w-24 md:h-24 rounded-xl object-cover"
                  />

                  <div className="flex-1 min-w-0">

                    <h3 className="font-bold text-gray-900">
                      {item.name}
                    </h3>

                    <p className="text-orange-500 font-bold mt-1">
                      ₹{item.price}
                    </p>

                    <div className="flex items-center gap-3 mt-3">

                      <button
                        onClick={() => decreaseQuantity(item.id)}
                        className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center hover:bg-gray-200"
                      >
                        <Minus size={15} />
                      </button>

                      <span className="font-bold">
                        {item.quantity}
                      </span>

                      <button
                        onClick={() => increaseQuantity(item.id)}
                        className="w-8 h-8 rounded-lg bg-orange-500 text-white flex items-center justify-center hover:bg-orange-600"
                      >
                        <Plus size={15} />
                      </button>

                    </div>

                  </div>

                  <div className="text-right">

                    <p className="font-black text-gray-900">
                      ₹{Number(item.price) * item.quantity}
                    </p>

                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-red-500 mt-4 hover:text-red-700"
                    >
                      <Trash2 size={18} />
                    </button>

                  </div>

                </div>

              ))}

              <button
                onClick={() => navigate("/")}
                className="text-orange-500 font-bold text-sm hover:underline"
              >
                + Add More Items
              </button>

            </div>

            {/* Order Summary */}
            <div className="space-y-5">

              {/* Customer Details */}
              <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">

                <h2 className="font-black text-lg text-gray-900 mb-5">
                  Delivery Details
                </h2>

                <div className="space-y-4">

                  {/* Name */}
                  <div>
                    <label className="text-sm font-semibold text-gray-600 mb-2 block">
                      Your Name
                    </label>

                    <div className="flex items-center border border-gray-200 rounded-xl px-3">
                      <User size={18} className="text-gray-400" />

                      <input
                        type="text"
                        name="name"
                        value={customer.name}
                        onChange={handleChange}
                        placeholder="Enter your name"
                        className="w-full p-3 outline-none text-sm"
                      />
                    </div>
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="text-sm font-semibold text-gray-600 mb-2 block">
                      Mobile Number
                    </label>

                    <div className="flex items-center border border-gray-200 rounded-xl px-3">
                      <Phone size={18} className="text-gray-400" />

                      <input
                        type="tel"
                        name="phone"
                        value={customer.phone}
                        onChange={handleChange}
                        placeholder="10 digit mobile number"
                        maxLength={10}
                        inputMode="numeric"
                        className="w-full p-3 outline-none text-sm"
                      />
                    </div>
                  </div>

                  {/* Address */}
                  <div>
                    <label className="text-sm font-semibold text-gray-600 mb-2 block">
                      Delivery Address
                    </label>

                    <div className="flex items-start border border-gray-200 rounded-xl px-3">
                      <MapPin size={18} className="text-gray-400 mt-3" />

                      <textarea
                        name="address"
                        value={customer.address}
                        onChange={handleChange}
                        placeholder="Enter your complete address"
                        rows="3"
                        className="w-full p-3 outline-none text-sm resize-none"
                      />
                    </div>
                  </div>

                </div>

              </div>

              {/* Bill Summary */}
              <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">

                <h2 className="font-black text-lg text-gray-900 mb-5">
                  Bill Summary
                </h2>

                <div className="space-y-3 text-sm">

                  <div className="flex justify-between text-gray-500">
                    <span>Items Total</span>
                    <span>₹{totalPrice}</span>
                  </div>

                  <div className="flex justify-between text-gray-500">
                    <span>Delivery Charges</span>
                    <span>To be confirmed</span>
                  </div>

                  <div className="border-t border-dashed border-gray-200 pt-4 flex justify-between text-lg font-black">
                    <span>Total</span>

                    <span className="text-orange-500">
                      ₹{totalPrice}
                    </span>
                  </div>

                </div>

                <button
                  onClick={placeOrder}
                  className="w-full mt-6 bg-green-600 hover:bg-green-700 text-white py-4 rounded-xl font-bold flex items-center justify-center gap-3 transition-all active:scale-95 shadow-lg shadow-green-100"
                >
                  <MessageCircle size={21} />
                  Place Order on WhatsApp
                </button>

                <p className="text-[11px] text-gray-400 text-center mt-3">
                  Your order details will be shared through WhatsApp.
                </p>

              </div>

            </div>

          </div>

        )}

      </div>

    </section>
  );
}