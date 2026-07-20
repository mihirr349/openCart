import { ProductDetails } from "../Data Object/ProductDetails.type";

export const searchProducts = (): ProductDetails => ({
    searchProduct: "MacBook",
    addToCartProduct: [""],
})

export const addMultipleProducts = (): ProductDetails => ({
    searchProduct: "",
    addToCartProduct: ["MacBook", "iPhone"]
})