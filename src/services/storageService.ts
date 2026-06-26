import { storage } from "../lib/firebase.ts";
import { ref as storageRef, uploadBytes, getDownloadURL } from "firebase/storage";

export const uploadImages = async (files: File[]) => {
  const urls: string[] = [];

  for (const file of files) {
    const fileRef = storageRef(storage, `products/${Date.now()}-${file.name}`);
    await uploadBytes(fileRef, file);
    const url = await getDownloadURL(fileRef);
    urls.push(url);
  }

  return urls;
};