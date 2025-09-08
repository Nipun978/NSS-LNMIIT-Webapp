import React, { createContext, useState, useEffect, useContext } from "react";
import { auth, db } from "../firebase"; // Import auth and db from your firebase.js
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  sendPasswordResetEmail,
} from "firebase/auth";
import { doc, setDoc, getDoc, onSnapshot } from "firebase/firestore"; // For Firestore operations
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true); // To manage initial loading state

  // Listen for auth state changes
  useEffect(() => {
    const unsubscribeAuth = onAuthStateChanged(auth, (firebaseUser) => {
      if (firebaseUser) {
        // User is signed in, set up a real-time listener for their document
        const userDocRef = doc(db, "users", firebaseUser.uid);
        const unsubscribeSnapshot = onSnapshot(userDocRef, (doc) => {
          if (doc.exists()) {
            setUser({ ...firebaseUser, ...doc.data() });
          } else {
            // If user document doesn't exist (e.g., new registration),
            // set basic user info. Role will be 'member' by default.
            setUser({
              uid: firebaseUser.uid,
              email: firebaseUser.email,
              role: "member", // Default role
              isApproved: false, // Default approval status
              department: "", // Default department
              username: "", // Default username
            });
          }
          setLoading(false);
        });
        return () => unsubscribeSnapshot(); // Cleanup snapshot listener
      } else {
        // User is signed out
        setUser(null);
        setLoading(false);
      }
    });

    return () => unsubscribeAuth(); // Cleanup auth state listener
  }, []);

  const login = async (email, password) => {
    try {
      const userCredential = await signInWithEmailAndPassword(
        auth,
        email,
        password
      );
      // onAuthStateChanged will handle setting the user state
      toast.success("Login successful!");
      return userCredential.user;
    } catch (error) {
      if (error.code === "auth/invalid-email" || error.code === "auth/wrong-password") {
        toast.error("Invalid email or password");
      } else {
        toast.error("Login failed: " + error.message);
      }
      throw error;
    }
  };

  const register = async (
    email,
    password,
    department,
    firstName,
    lastName,
    username,
    photoURL
  ) => {
    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );
      const firebaseUser = userCredential.user;

      // Store additional user data in Firestore
      await setDoc(doc(db, "users", firebaseUser.uid), {
        email: firebaseUser.email,
        role: "member", // Default role for new registrations
        isApproved: false, // Default approval status
        department: department,
        firstName: firstName,
        lastName: lastName,
        username: username,
        photoURL: photoURL,
      });

      toast.success("Registration successful!");
      // onAuthStateChanged will handle setting the user state
      return firebaseUser;
    } catch (error) {
      if (error.code === "auth/email-already-in-use") {
        toast.error("User with this email already exists");
      } else {
        toast.error("Registration failed: " + error.message);
      }
      throw error;
    }
  };

  const logout = async () => {
    try {
      await signOut(auth);
      toast.success("Logout successful!");
      // onAuthStateChanged will handle setting the user state to null
    } catch (error) {
      toast.error("Logout failed: " + error.message);
      throw error;
    }
  };

  const updateUser = async (uid, updatedFields) => {
    try {
      const userDocRef = doc(db, "users", uid);
      await setDoc(userDocRef, updatedFields, { merge: true }); // Merge to update specific fields
      // Re-fetch user data to update context if needed, or rely on onAuthStateChanged
      // For immediate UI update, you might update the local user state directly
      setUser((prevUser) => ({ ...prevUser, ...updatedFields }));
    } catch (error) {
      toast.error("Failed to update user profile: " + error.message);
      throw error;
    }
  };

  const resetPassword = async (email) => {
    try {
      await sendPasswordResetEmail(auth, email);
      toast.success("Password reset email sent! Please check your inbox.");
    } catch (error) {
      toast.error("Failed to send password reset email: " + error.message);
      throw error;
    }
  };

  const value = {
    user,
    loading,
    login,
    register,
    logout,
    updateUser,
    resetPassword,
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}{" "}
      {/* Render children only after initial loading */}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  return useContext(AuthContext);
};

export { AuthContext };
