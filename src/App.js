// src/App.js
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import './App.css';

import Navbar                  from './components/Navbar';
import ViewDoctor              from './components/ViewDoctor';
import AddDoctor               from './components/AddDoctor';
import UpdateDoctor            from './components/UpdateDoctor';
import ViewSpecialization      from './components/ViewSpecialization';
import DoctorsBySpecialization from './components/DoctorsBySpecialization';
import ViewTodaysSurgery       from './components/ViewTodaysSurgery';
import UpdateSurgery           from './components/UpdateSurgery';

function App() {
  return (
    <Router>
      <div className="cw-app">
        <Navbar />
        <main className="cw-main">
          <Routes>
            <Route path="/"                                        element={<Navigate to="/view-doctors" replace />} />
            <Route path="/view-doctors"                            element={<ViewDoctor />} />
            <Route path="/add-doctor"                              element={<AddDoctor />} />
            <Route path="/update-doctor/:doctorId/:doctorName"     element={<UpdateDoctor />} />
            <Route path="/view-specializations"                    element={<ViewSpecialization />} />
            <Route path="/doctors-by-specialization/:code"         element={<DoctorsBySpecialization />} />
            <Route path="/view-todays-surgery"                     element={<ViewTodaysSurgery />} />
            <Route path="/update-surgery/:surgeryId/:surgeryCategory/:surgeryDate/:startTime/:endTime/:doctorId"
                                                                   element={<UpdateSurgery />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
