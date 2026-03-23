import React, { lazy, Suspense } from 'react'; // 1. Import lazy and Suspense
import { Route, Routes } from 'react-router-dom';
import './App.css';

// Layout Components (Usually kept non-lazy as they appear on every page)
import Header from './component/header';
import Footer from './component/Footer';

// 2. Dynamic Imports for Screens
const HomeScreen = lazy(() => import('./screen/Home.jsx'));
const ServiceScreen = lazy(() => import('./screen/Service.jsx'));
const ContactScreen = lazy(() => import('./screen/Contact.jsx'));
const NotFound = lazy(() => import('./screen/NotFound.jsx'));


// 3. Simple Loading Component for the transition
const PageLoader = () => (
    <div className="loader-container">
        <div className="spinner"></div>
        <p>Loading MoonStore...</p>
    </div>
);

function App() {
  return (
    <div className="app-container">
      <Header />
      
      {/* 4. Wrap Routes in Suspense */}
      <Suspense fallback={<PageLoader />}>
        <main className="content-area">
          <Routes>
            <Route path='/' element={<HomeScreen />} />
            <Route path='/services' element={<ServiceScreen />} />
            <Route path='/contact' element={<ContactScreen />} />
            <Route path='*' element={<NotFound />} />
          </Routes>
        </main>
      </Suspense>

      <Footer />
    </div>
  )
}

export default App;