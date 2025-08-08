// import { useEffect, useState } from "react";
// import reactLogo from "./assets/react.svg";
// import viteLogo from "/vite.svg";
// import "./App.css";
// import { Navigate, Route, Routes} from "react-router-dom";
// import NavBar from "./Components/NavBar";
// import Home from "./Pages/Home";
// import LoginPage from "./Pages/LoginPage";
// import SignupPage from "./Pages/SignupPage";
// import SettingPage from "./Pages/SettingPage";
// import ProfilePage from "./Pages/ProfilePage";
// import { userAuth } from "../context/authContext";
// import { Loader } from "lucide-react";
// import { Toaster } from "react-hot-toast";
// function App() {

//   const {checkAuth,authUser,isCheckAuth}=userAuth()

//   useEffect(()=>
//   { 
//     checkAuth()

//   },[checkAuth])
//     console.log("checking authuser at home ......................",authUser)


//   // if(isCheckAuth && !authUser)
//   // {
//   //   return(<div className="flex items-center justify-center h-screen">
//   //     <Loader className="size-10 animate-spin"></Loader>
//   //   </div>)
    

//   // }



//   return (
//     <>
//     { <NavBar></NavBar>}
//          <Routes>
//         <Route path="/" element={authUser?<Home></Home>:<Navigate to="/login"></Navigate>}></Route>
//         <Route path="/login" element={!authUser?<LoginPage></LoginPage>:<Navigate to='/'></Navigate>}></Route>
//         <Route path="/signup" element={!authUser?<SignupPage></SignupPage>:<Navigate to='/'></Navigate>}></Route>
//         <Route path="/settings" element={authUser&&<SettingPage></SettingPage>}></Route>
//         <Route path="/profile" element={authUser?<ProfilePage></ProfilePage>:<Navigate to ="/login"></Navigate>}></Route>
//        </Routes>
//        <div><Toaster/></div>

//     </>
         

      
//   );
// }

// export default App;



import { useEffect } from "react";
import "./App.css";
import { Navigate, Route, Routes } from "react-router-dom";
import NavBar from "./Components/NavBar";
import Home from "./Pages/Home";
import LoginPage from "./Pages/LoginPage";
import SignupPage from "./Pages/SignupPage";
import SettingPage from "./Pages/SettingPage";
import ProfilePage from "./Pages/ProfilePage";
import { userAuth } from "../context/authContext";
import { Loader } from "lucide-react";
import { Toaster } from "react-hot-toast";

function App() {
  const { checkAuth, authUser, isCheckAuth } = userAuth();

  useEffect(() => {
    checkAuth(); // runs once on app mount
  }, [checkAuth]);

  console.log("checking authUser in App.jsx:", authUser);

  // if (isCheckAuth) {
  //   return (
  //     <div className="flex items-center justify-center h-screen">
  //       <Loader className="size-10 animate-spin" />
  //     </div>
  //   );
  // }

  return (
    <>
      {authUser && <NavBar />}
      <Routes>
        <Route
          path="/"
          element={authUser ? <Home /> : <Navigate to="/login" />}
        />
        <Route
          path="/login"
          element={!authUser ? <LoginPage /> : <Navigate to="/" />}
        />
        <Route
          path="/signup"
          element={!authUser ? <SignupPage /> : <Navigate to="/" />}
        />
        <Route
          path="/settings"
          element={authUser ? <SettingPage /> : <Navigate to="/login" />}
        />
        <Route
          path="/profile"
          element={authUser ? <ProfilePage /> : <Navigate to="/login" />}
        />
      </Routes>
      <Toaster />
    </>
  );
}

export default App;

