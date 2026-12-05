import { db } from "../data/data.js";
import {
    collection,
    getDoc,
    getDocs,
    doc,
    addDoc,
    deleteDoc
} from "firebase/firestore";

const productsCollection = collection(db, "products");

export const getAllProducts = async () => {
    const productsSnapshot = await getDocs(productsCollection);
    return productsSnapshot.docs.map(doc => (
        {
            ...doc.data(),
            id: doc.id
        }
    ));
};

export const getProductById = async (id) => {
    const product = await getDoc(doc(productsCollection, id));

    if (product.exists()) {
        return product.data();
    }

    return null;
};

export const createProduct = async (productData) => {
    const docRef = await addDoc(productsCollection, productData);
    return { id: docRef.id, ...productData };
};

export const deleteProduct = async (id) => {
    const productRef = doc(productsCollection, id);
    const product = await getDoc(productRef);

    if (!product.exists()) return null;

    await deleteDoc(productRef);
    return id;
};