// import React, {
//   Children,
//   createContext,
//   useContext,
//   useEffect,
//   useState,
// } from "react";
// import { axiosInstance } from "../src/lib/axios";
// import apiClient from "../utils/apiClient";
// import axios from "axios";
// import toast from "react-hot-toast";

// export const AuthContext = createContext(null);

// export default function AuthProvider({ children }) {
//   const [authUser, setAuthUser] = useState(null);
//   // const [token, setToken] = useState(null);
//   const [isLogin, setIsLogin] = useState(false);
//   // const [loading, setLoading] = useState(false);
//   const [isSignUp, setIsSignUp] = useState(false);
//   // const [updateProfile, setUpdateProfile] = useState(false);
//   // const [userLogidin, setUserLogedin] = useState(false);
//   const [isCheckAuth, setIsCheckAuth] = useState(true);

//   //  Check if the user is authenticated
//   const checkAuth = async () => {
//     try{
//        const res = await axios.get("http://localhost:5000/auth/checkuser", {
//       withCredentials: true,
//     });
//     console.log("check Auth in authcontext ", res.data);
//     setAuthUser(res.data)

//     } catch(err)
//     {
//       console.log("error in checkAuth",err)
//       setIsCheckAuth(false)
//     }
   
//     // setUserLogedin(true)
//       // setIsCheckAuth(true)

//       // .catch((err) => {
//       //   console.log("Check user is failed", err);
//       //   toast.error("checkuser not found");
//       //   setIsCheckAuth(false);
//       // });
//   };

//   //  Signup function
//   const signupUser = async (formData) => {
//     // console.log("form data in auth context",formData)
//     setIsSignUp(true);
//     const res = await axios.post("http://localhost:5000/auth/user", formData, {
//       withCredentials: true,
//     });

//     setAuthUser(res.data)
//       //  setIsCheckAuth(true)

//       .catch((err) => {
//         console.log("SignUp failed", err);
//         toast.error("SignUp failed  . Please check your username or password");
//         // alert("SignUp failed. Please check your username or password.");

//         setIsSignUp(false);
//       });
//   };

//   //Login page

//   const loginUser = async (loginData) => {
//     // setIsLogin(true);
//     const res = await axios.post(
//       "http://localhost:5000/auth/login",
//       loginData,
//       { withCredentials: true }
//     );
//     console.log("Login successful at authcontext", res);
//     setAuthUser(res.data)
//       // setIsCheckAuth(true)

//       .catch((err) => {
//         console.log("Login failed", err);
//         alert("Login failed. Please check your username or password.");

//         setIsLogin(false);
//       });
//   };

//   //LogOut

//   const logout = async () => {
//     try{
//        const res = await axios.get("http://localhost:5000/auth/logout");
//     console.log("Logout Succesfull", res.data);
//     toast.success("logout succefull")
//     setAuthUser(null)

//     }catch(err)
//     {
//       console.log("error in logout",err)

//     }
   

//     // setIsLogin(false)
//     // setToken(null)
//     // setAuthUser(null)
//     // setUserLogedin(false)
//     // console.log(".......at logout", authUser)

//       // .catch((err) => {
//       //   console.log("LogOut failed", err);
//       //   alert("LogOut failed. Please check your username or password.");

//       //   setIsLogin(false);
//       //   console.log("login ")
//       // });
//   };

//   return (
//     <AuthContext.Provider
//       value={{
//         isLogin,
//         // loading,
//         isSignUp,
//         // updateProfile,
//         isCheckAuth,
//         checkAuth,
//         authUser,
//         signupUser,
//         loginUser,
//         logout,
//         // token,
//       }}
//     >
//       {children}
//     </AuthContext.Provider>
//   );
// }

// export function userAuth() {
//   const context = useContext(AuthContext);
//   if (!context) throw new Error("Authcontext not found");
//   return context;
// }


import React, {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";
import axios from "axios";
import toast from "react-hot-toast";

export const AuthContext = createContext(null);

export default function AuthProvider({ children }) {
  const [authUser, setAuthUser] = useState(null);
  const [isLogin, setIsLogin] = useState(false);
  const [isSignUp, setIsSignUp] = useState(false);
  const [isCheckAuth, setIsCheckAuth] = useState(true); // auth status loading

  // ✅ Check if user is authenticated
  const checkAuth = async () => {
    try {
      const res = await axios.get("http://localhost:5000/auth/checkuser", {
        withCredentials: true,
      });
      console.log("✅ Authenticated user:", res.data);
      setAuthUser(res.data);
    } catch (err) {
      console.log("❌ Not authenticated:", err?.response?.data || err.message);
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
    } catch (err) {
      console.log("❌ Signup failed:", err);
      toast.error("Signup failed. Please check your input.");
    } finally {
      setIsSignUp(false);
    }
  };

  // ✅ Login user
  const loginUser = async (loginData) => {
    try {
      setIsLogin(true);
      const res = await axios.post(
        "http://localhost:5000/auth/login",
        loginData,
        { withCredentials: true }
      );
      console.log("✅ Login successful:", res.data);
      setAuthUser(res.data);
      toast.success("Login successful");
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
