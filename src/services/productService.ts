import {
  collection,
  getDocs,
  addDoc,
  deleteDoc,
  doc,
  updateDoc,
  query,
  where,
  serverTimestamp
} from "firebase/firestore";
import { db } from "../lib/firebase.ts";

const productRef = collection(db, "products");

export const getProducts = async () => {
  const q = query(productRef, where("isActive", "==", true));
  const snapshot = await getDocs(q);

  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));
};

export const addProduct = async (product: any) => {
  await addDoc(collection(db, "products"), {
    ...product,
    createdAt: serverTimestamp(),
  });
};

export const updateProduct = async (id: string, product: any) => {
  return await updateDoc(doc(db, "products", id), product);
};

export const deleteProduct = async (id: string) => {
  return await deleteDoc(doc(db, "products", id));
};