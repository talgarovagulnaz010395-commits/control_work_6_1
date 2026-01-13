import { create } from "zustand";
import data from "../data";

export const UseProductStore = create (() => ({
    categories: data.categories,
    products: data.products,
    selectedCategory:"All",
}))
export default UseProductStore;

