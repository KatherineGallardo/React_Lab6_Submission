import React from 'react';

// add this to make routes work
import { BrowserRouter, Routes, Route } from 'react-router-dom';

// import main layout components
import Header from './components/Header';
import Footer from './components/Footer';

// import pages
import Home from './pages/Home';
import EmployeeManagement from './pages/EmployeeManagement';

import './App.css';

function App() {

  return (
    <BrowserRouter>

      {/* Header stays persistent across all pages */}
      <Header />

      {/* Routes controls what shows based on the URL */}
      <Routes>

        {/* Home page */}
        <Route path="/" element={<Home />} />

        {/* Employee Management page */}
        <Route path="/employee-management" element={<EmployeeManagement />} />

      </Routes>

      {/* Footer stays persistent across all pages */}
      <Footer />

    </BrowserRouter>
  );
}

export default App;