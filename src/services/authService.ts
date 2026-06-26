import {
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  createUserWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
} from "firebase/auth";
import type {
  User,
  UserCredential
} from "firebase/auth"
import {
  doc,
  setDoc,
  getDoc,
  serverTimestamp
} from "firebase/firestore"
import { auth, db } from "../lib/firebase.ts";

const provider = new GoogleAuthProvider()

export const loginAdmin = async (email: string, password: string) => {
  const userCredential = await signInWithEmailAndPassword(auth, email, password)

  const user = userCredential.user

  const userDocRef = doc(db, "users", user.uid)
  const userDoc = await getDoc(userDocRef)

  if (!userDoc.exists()) {
    await signOut(auth)
    throw new Error("No user profile found.")
  }

  const role = userDoc.data().role

  if (role !== "admin") {
    await signOut(auth)
    throw new Error("Access denied. Not an admin account.")
  }

  return user
}

export const logoutAdmin = async () => {
  return await signOut(auth);
};

export const observeAuth = (callback: any) => {
  return onAuthStateChanged(auth, callback);
};

export const loginWithEmail = async (
  email: string,
  password: string
): Promise<UserCredential> => {
  const userCredential = await signInWithEmailAndPassword(auth, email, password)

  const userRef = doc(db, "users", userCredential.user.uid)
  const userDoc = await getDoc(userRef)

  if (!userDoc.exists()) {
    throw new Error("User profile not found. Please create an account.")
  }

  return userCredential
}

export const registerWithEmail = async (
  email: string,
  password: string
): Promise<UserCredential> => {
  const userCredential = await createUserWithEmailAndPassword(auth, email, password)

  await setDoc(doc(db, "users", userCredential.user.uid), {
    email: userCredential.user.email,
    role: "user",
    createdAt: serverTimestamp(),
  })

  return userCredential
}

export const getUserRole = async (uid: string): Promise<string | null> => {
  const userDoc = await getDoc(doc(db, "users", uid))
  if (!userDoc.exists()) return null
  return userDoc.data().role
}

export const loginWithGoogle = async (): Promise<UserCredential> => {
  const userCredential = await signInWithPopup(auth, provider)

  const userRef = doc(db, "users", userCredential.user.uid)
  const userDoc = await getDoc(userRef)

  if (!userDoc.exists()) {
    await setDoc(userRef, {
      email: userCredential.user.email,
      role: "user",
      createdAt: serverTimestamp(),
      provider: "google",
    })
  }

  return userCredential
}

export const logoutUser = async (): Promise<void> => {
  await signOut(auth)
}

export const observeAuthState = (
  callback: (user: User | null) => void
) => {
  return onAuthStateChanged(auth, callback)
}

export const getCurrentUser = () => {
  return auth.currentUser
}