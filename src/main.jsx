import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { BrowserRouter, Routes, Route } from "react-router-dom";

import App from './App.jsx'
import AuthProvider from '../context/authContext.jsx';
import ChatContext from '../context/chatContext.jsx';

createRoot(document.getElementById('root')).render(
  <AuthProvider>
    <ChatContext>
     <BrowserRouter>
   <StrictMode>
    <App />
  </StrictMode>
  </BrowserRouter>
  </ChatContext>
  </AuthProvider>
 
 
)
