import {
    collection,
    addDoc,
    updateDoc,
    deleteDoc,
    doc,
    onSnapshot,
    query,
    orderBy,
    serverTimestamp,
    Timestamp,
} from "firebase/firestore"
import type { Unsubscribe } from "firebase/firestore"
import { db } from "../lib/firebase.ts"
import { increment } from "firebase/firestore"

export interface WaitlistEntry {
  id: string
  email: string
  createdAt: Timestamp
  source: string
  status: "pending" | "contacted"
}

/**
 * ➕ Add email to waitlist
 */
export const addToWaitlist = async (
  email: string,
  source = "landing_v1"
) => {

  await addDoc(collection(db, "waitlist"), {
    email,
    source,
    status: "pending",
    createdAt: serverTimestamp(),
  })

  await updateDoc(doc(db, "stats", "waitlist"), {
    count: increment(1)
  })

}

/**
 * 🔥 Real-time subscription
 */
export const subscribeToWaitlist = (
  callback: (entries: WaitlistEntry[]) => void
): Unsubscribe => {
  const q = query(
    collection(db, "waitlist"),
    orderBy("createdAt", "desc")
  )

  return onSnapshot(q, (snapshot) => {
    const entries: WaitlistEntry[] = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...(doc.data() as Omit<WaitlistEntry, "id">),
    }))

    callback(entries)
  })
}

/**
 * 🗑 Delete entry
 */
export const deleteWaitlistEntry = async (id: string) => {
  return await deleteDoc(doc(db, "waitlist", id))
}

/**
 * ✉ Mark as contacted
 */
export const markAsContacted = async (id: string) => {
  return await updateDoc(doc(db, "waitlist", id), {
    status: "contacted",
  })
}