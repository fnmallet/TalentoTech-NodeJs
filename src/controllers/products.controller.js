import { getAllProductsService, getProductByIdService, createProductService, deleteProductService } from '../services/products.service.js';

export const getAllProducts = async (_, res) => {
    try {
        const products = await getAllProductsService();
        res.status(200).send({ products });
    } catch (error) {
        console.error(error);
        res.status(500).send({
            message: "Error al obtener los productos"
        });
    }
};

export const getProductById = async (req, res) => {
    const { id } = req.params;

    try {
        const product = await getProductByIdService(id);
        if (!product) {
            return res.status(404).send({ message: "Producto no encontrado" });
        }
        res.status(200).send({ product });
    } catch (error) {
        console.error(error);
        res.status(500).send({
            message: "Error al obtener el producto",
        });
    }
};

export const createProduct = async (req, res) => {
    const { name, price, description, discount } = req.body;

    if (typeof name !== "string"
        || !name.trim()
        || typeof price !== "number"
        || price <= 0
        || typeof description !== "string"
        || !description.trim()
        || typeof discount !== "number"
        || discount < 0
        || discount > 100
    ) {
        res.status(400).send({ message: "Faltan campos requeridos" });
        return;
    }

    try {
        const product = await createProductService({
            name,
            price,
            description,
            discount
        });
        res.status(200).send({
            message: "Producto creado exitosamente",
            id: product.id
        });
    } catch (error) {
        console.error(error);
        res.status(500).send({
            message: "Error al crear el producto"
        });
    }
};

export const deleteProduct = async (req, res) => {
    const { id } = req.params;
    try {
        const idDeleted = await deleteProductService(id);
        if (!idDeleted) {
            return res.status(404).send({ message: "Producto no encontrado" });
        }
        res.status(200).send({ message: `Producto con ID: ${idDeleted} eliminado` });
    } catch (error) {
        console.error(error);
        res.status(500).send({ message: "Error al eliminar el producto" });
    }
};