import { ProductDetails } from "../Data Object/ProductDetails.type";

export const searchProducts = (): ProductDetails => ({
    searchProduct: "MacBook",
    addToCartProduct: [""],
    price: "",
    quantity: 0,
    withoutTax: "0"
})

export const addOneProduct = (): ProductDetails => ({
    searchProduct: "",
    addToCartProduct: ["MacBook"],
    price: "602.00",
    quantity: 1,
    withoutTax: "500.00"
})

export const addMultipleProducts = (): ProductDetails[] => {
    return [
        {
            searchProduct: "",
            addToCartProduct: ["MacBook"],
            price: "602.00",
            quantity: 2,
            withoutTax: "500.00"
        },
        {
            searchProduct: "",
            addToCartProduct: ["iPhone"],
            price: "123.20",
            quantity: 1,
            withoutTax: "101.00"
        }
    ];
}