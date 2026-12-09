import Papa from "papaparse";
import { MENU_CSV_URL } from "../config/menuConfig";

export const getFoodItems = () => {
  return new Promise((resolve, reject) => {
    Papa.parse(MENU_CSV_URL, {
      download: true,
      header: true,
      skipEmptyLines: "greedy",

      transformHeader: (header) => header.trim(),

      complete: (results) => {
        console.log("Google Sheet Raw Data:", results.data);

        const foods = results.data
          .map((item, index) => ({
            id: String(item.ID || index + 1).trim(),
            name: (item["Food Name"] || "").trim(),
            category: (item.Category || "").trim(),
            description: (item.Description || "").trim(),
            price: Number(item.Price),
            image: (item["Image URL"] || "").trim(),
            rating: Number(item.Rating) || 4.5,
            veg: String(item.Veg).trim().toLowerCase() === "true",
          }))
          .filter((food) => {
            return (
              food.name !== "" &&
              Number.isFinite(food.price) &&
              food.price > 0
            );
          });

        // Remove duplicate entries
        const uniqueFoods = [
          ...new Map(
            foods.map((food) => [
              food.id,
              food,
            ])
          ).values(),
        ];

        console.log("Final Food Items:", uniqueFoods);

        resolve(uniqueFoods);
      },

      error: (error) => {
        reject(error);
      },
    });
  });
};