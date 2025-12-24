// "fullname":"admin",
//     "email":"admin@2001",
//     "password":"admin001"

import React, { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";

export const AuthContext = createContext(null);

export default function AuthProvider({ children }) {
  const [authUser, setAuthUser] = useState(null);
  const [isLogin, setIsLogin] = useState(false);
  const [isSignUp, setIsSignUp] = useState(false);
  const [isCheckAuth, setIsCheckAuth] = useState(true); // auth status loading
  const [isupdetProfile, setIsUpdateProfile] = useState(false);
  const [allUsers, setAllusers] = useState([]);
  const[message , setMessages]=useState([])
  const[onlineUsers,setOnlineUsers]=useState([])


  // ✅ Check if user is authenticated
  const checkAuth = async () => {
    try {
      const res = await axios.get("http://localhost:5000/auth/checkuser", {
        withCredentials: true,
      });
      console.log("✅ Authenticated user:", res.data);
      setAuthUser(res.data);
    } catch (err) {
      console.log(
        "❌ Not authenticated...:",
        err?.response?.data || err.message
      );
      setAuthUser(null); // clear user
    } finally {
      setIsCheckAuth(false); // done checking
    }
  };

  // ✅ Signup user
  const signupUser = async (formData) => {
    try {
      setIsSignUp(true);
      const res = await axios.post(
        "http://localhost:5000/auth/user",
        formData,
        { withCredentials: true }
      );
      setAuthUser(res.data);
      toast.success("Signup successful");
      console.log("res in signup", res.data);
    } catch (err) {
      console.log("❌ Signup failed:", err);
      toast.error("Signup failed. Please check your input.");
    } finally {
      setIsSignUp(false);
    }
  };

  // ✅ Login user
  const loginUser = async (loginData) => {
    console.log("the login user functioon called at autuh contect ....................")
    try {
      // setIsLogin(true);
      const res = await axios.post(
        "http://localhost:5000/auth/login",
        loginData,
        { withCredentials: true }
      );
      console.log("✅ Login successful:", res.data);
      setAuthUser(res.data);
      // toast.success("Login successful");
    } catch (err) {
      console.log("❌ Login failed:", err);
      toast.error("Login failed. Please check your credentials.");
    } finally {
      setIsLogin(false);
    }
  };

  // ✅ Logout user
  const logout = async () => {
    try {
      await axios.get("http://localhost:5000/auth/logout", {
        withCredentials: true,
      });
      setAuthUser(null);
      toast.success("Logout successful");
    } catch (err) {
      console.log("❌ Logout failed:", err);
      toast.error("Logout failed");
    }
  };

  const updateProfile = async (data) => {
    console.log("upload profile function caleed");
    setIsUpdateProfile(true);
    try {
      const res = await axios.put("http://localhost:5000/auth/profile", data);
      console.log("upload profile", res.data);
      authUser(res.data);
      toast.success("Profile uploded successfully");
    } catch (error) {
      console.log(error);
      toast.error("error to upload");
    }
  };

  const getAllusersExep = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/users/getUsersExpet/",
        { withCredentials: true }
      );
      console.log("....all users exept the loginuser at authContext", res.data);
      setAllusers(res.data);
    } catch (error) {
      set;
      console.log("error to get users", error);
      toast.error("Failed to get users");
    }
  };



  const getMessageById=async(id)=>
  {
    try {
      console.log("the id is for get messages.........",id)
      const res=await axios.get(`http://localhost:5000/msg/${id}/`,{withCredentials:true})
            console.log("....mesaegs by id ", res.data.messages);
            setMessages(res.data.messages)

    } catch (error) {
      console.log("error in getMEssages",error)
    }
  }

  return (
    <AuthContext.Provider
      value={{
        authUser,
        isLogin,
        isSignUp,
        isCheckAuth,
        checkAuth,
        signupUser,
        loginUser,
        logout,
        onlineUsers,
        isupdetProfile,
        updateProfile,
        getAllusersExep,
        allUsers,
        getMessageById,
            setMessages,
            message

      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function userAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("AuthContext not found");
  return context;
}
