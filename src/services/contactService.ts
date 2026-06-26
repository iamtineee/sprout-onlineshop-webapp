import {
  collection,
  addDoc,
  serverTimestamp,
  getDocs,
  query,
  orderBy,
  deleteDoc,
  doc,
} from "firebase/firestore"
import { db } from "../lib/firebase"

export interface ContactMessage {
  id?: string
  name: string
  email: string
  message: string
  createdAt: any
}

/* 🌱 Send message */
export const sendContactMessage = async (
  name: string,
  email: string,
  message: string
) => {
  return await addDoc(collection(db, "contacts"), {
    name,
    email,
    message,
    createdAt: serverTimestamp(),
  })
}

/* 🌿 Fetch messages (admin) */
export const getContactMessages = async (): Promise<ContactMessage[]> => {
  const q = query(
    collection(db, "contacts"),
    orderBy("createdAt", "desc")
  )

  const snapshot = await getDocs(q)

  return snapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data(),
  })) as ContactMessage[]
}

/* 🗑 Delete message (admin) */
export const deleteContactMessage = async (id: string) => {
  return await deleteDoc(doc(db, "contacts", id))
}