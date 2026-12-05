import {
    getAllProducts,
    getProductById,
    createProduct,
    deleteProduct
} from "../models/products.model.js";

export const getAllProductsService = async () => {
    const products = await getAllProducts();
    return products;
};

export const getProductByIdService = async (id) => {
    const product = await getProductById(id);
    return product;
};

export const createProductService = async (productData) => {
    const newProduct = await createProduct(productData);
    return newProduct;
};

export const deleteProductService = async (id) => {
    const idDeleted = await deleteProduct(id);
    return idDeleted;
};