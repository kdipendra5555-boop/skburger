import Hero from "../Components/Hero";
import FoodMenu from "../Components/FoodMenu";
import Footer from "../Components/Footer";


export default function Welcome() {
  return (
    <main className="bg-[#FFFDF8] min-h-screen">
      <Hero />
      <FoodMenu/>
      <Footer/>
      
    </main>
  );
}
