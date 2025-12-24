import axios from "axios";
import React, { createContext, useState,useContext } from "react";
export const chatProvider = createContext();

export default function ChatContext({ children }) {
  const [messages, Setmessages] = useState([]);
  const [users, Setusers] = useState([]);
  const [selectedUser, SetselectedUser] = useState(null);
  const [isMessagesLoading, SetisMessagesLoading] = useState(false);
  const [isUsersLoading, SetisUsersLoading] = useState(false);


//   const getUsers = async () => {
//     SetisUsersLoading(true)
//     try {
//       const res = await axios.get("http://localhost:5000/users/getUsersExpet/",{withCredentials:true});
//       Setusers(res.data)
//     } catch (error) {
//       toast.error(error.response.data.message);
//     } finally {
//       SetisUsersLoading(false);
//     }
//   }



  const getUsers = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/users/getUsersExpet/",
        { withCredentials: true }
      );
      console.log("....all users exept the loginuser at authContext", res.data);
      Setusers(res.data);
    } catch (error) {
      
      console.log("error to get users", error);
      toast.error("Failed to get users");
    }
  };
  console.log("..................................users in chhhat Conext",users)

// getUsers()

  const getMessages= async (userId) => {
    console.log("this is id in getMessagges...................",userId);
    
    SetisMessagesLoading(true) 
    try {
      const res=await axios.get(`http://localhost:5000/msg/${userId}/`,{withCredentials:true})
      Setmessages(res.data);
    } catch (error) {
      toast.error(error.response.data.message);
    } finally {
      SetisMessagesLoading(false);
    }
  }

      console.log("............................ messages in chhhat Conext",messages)


  const sendMessage = async (messageData) => {
    const { selectedUser, messages } = get();
    try {
      const res = await axios.post(
        `/msg/send/${selectedUser._id}`,
        messageData
      );
      Setmessages([...messages, res.data])
    } catch (error) {
      toast.error(error.response.data.message);
    }
  }

//  const subscribeToMessages =() => {
//     const { selectedUser } = get();
//     if (!selectedUser) return;

//     const socket = useAuthStore.getState().socket;

//     socket.on("newMessage", (newMessage) => {
//       const isMessageSentFromSelectedUser =
//         newMessage.senderId === selectedUser._id;
//       if (!isMessageSentFromSelectedUser) return;

//       set({
//         messages: [...get().messages, newMessage],
//       });
//     });
//   }

//   unsubscribeFromMessages: () => {
//     const socket = useAuthStore.getState().socket;
//     socket.off("newMessage");
//   },

//   setSelectedUser: (selectedUser) => set({ selectedUser }),
// }));

  



  return <chatProvider.Provider value={{
    sendMessage,
    getMessages,
    getUsers,
    messages ,
    users,
    Setusers,
    selectedUser,
    SetselectedUser,
    isMessagesLoading,
    SetisMessagesLoading,
    SetisUsersLoading,
    isUsersLoading,
    
  }}>{children}</chatProvider.Provider>;
}

export function chatStore() {
  const context = useContext(chatProvider);
  if (!context) throw new Error("AuthContext not found");
  return context;
}

// import { create } from "zustand";
// import toast from "react-hot-toast";
// import { axiosInstance } from "../lib/axios";
// import { useAuthStore } from "./useAuthStore";
// import axios from "axios";

// export const useChatStore = create((set, get) => ({
//   messages: [],
//   users: [],
//   selectedUser: null,
//   isUsersLoading: false,
//   isMessagesLoading: false,

//   getUsers: async () => {
//     set({ isUsersLoading: true });
//     try {
//       const res = await axiosInstance.get("/messages/users");
//       set({ users: res.data });
//     } catch (error) {
//       toast.error(error.response.data.message);
//     } finally {
//       set({ isUsersLoading: false });
//     }
//   },

//   getMessages: async (userId) => {
//     set({ isMessagesLoading: true });
//     try {
//       const res = await axiosInstance.get(`/messages/${userId}`);
//       set({ messages: res.data });
//     } catch (error) {
//       toast.error(error.response.data.message);
//     } finally {
//       set({ isMessagesLoading: false });
//     }
//   },
//   sendMessage: async (messageData) => {
//     const { selectedUser, messages } = get();
//     try {
//       const res = await axiosInstance.post(
//         `/messages/send/${selectedUser._id}`,
//         messageData
//       );
//       set({ messages: [...messages, res.data] });
//     } catch (error) {
//       toast.error(error.response.data.message);
//     }
//   },

//   subscribeToMessages: () => {
//     const { selectedUser } = get();
//     if (!selectedUser) return;

//     const socket = useAuthStore.getState().socket;

//     socket.on("newMessage", (newMessage) => {
//       const isMessageSentFromSelectedUser =
//         newMessage.senderId === selectedUser._id;
//       if (!isMessageSentFromSelectedUser) return;

//       set({
//         messages: [...get().messages, newMessage],
//       });
//     });
//   },

//   unsubscribeFromMessages: () => {
//     const socket = useAuthStore.getState().socket;
//     socket.off("newMessage");
//   },

//   setSelectedUser: (selectedUser) => set({ selectedUser }),
// }));
