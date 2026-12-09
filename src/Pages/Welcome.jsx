import Hero from "../Components/Hero";
import FoodCategories from "../Components/FoodCategories";
import FoodMenu from "../Components/FoodMenu";


export default function Welcome() {
  return (
    <main className="bg-[#FFFDF8] min-h-screen">
      <Hero />
      <FoodMenu/>
      
    </main>
  );
}
