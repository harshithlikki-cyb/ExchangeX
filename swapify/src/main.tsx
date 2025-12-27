import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Profile from './pages/Profile';
import Chat from './pages/Chat';
import Requests from './pages/Requests';
import RequestForm from './pages/RequestForm';
import './index.css';

const root = ReactDOM.createRoot(document.getElementById('app') as HTMLElement);

root.render(
  <React.StrictMode>
    <BrowserRouter>
      <AppProvider>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/profile/:id" element={<Profile />} />
          <Route path="/chat/:id" element={<Chat />} />
          <Route path="/requests" element={<Requests />} />
          <Route path="/request/:id" element={<RequestForm />} />
        </Routes>
      </AppProvider>
    </BrowserRouter>
  </React.StrictMode>
);
