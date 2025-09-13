import axios from "axios";
import _ from "lodash";

const API_URL = "https://dummyjson.com/recipes";

export const fetchRecipes = async () => {
  try {
    const response = await axios.get(API_URL);
    return response.data.recipes;
  } catch (error) {
    console.error("Error fetching recipes:", error);
    throw error;
  }
};
