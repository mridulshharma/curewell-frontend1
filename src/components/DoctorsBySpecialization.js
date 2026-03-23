// src/components/DoctorsBySpecialization.js
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getDoctorsBySpecialization } from '../services/CureWellService';

const DoctorsBySpecialization = () => {
  const { code } = useParams();
  const [doctors,  setDoctors]  = useState([]);
  const [errorMsg, setErrorMsg] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    getDoctorsBySpecialization(code)
      .then(res => setDoctors(res.data))
      .catch(() => setErrorMsg('Could not load doctors for this specialization.'));
  }, [code]);

  return (
    <div className="cw-page-container">
      <div className="cw-card">
        <div className="d-flex align-items-center gap-3 mb-4">
          <button className="btn cw-btn-ghost btn-sm" onClick={() => navigate('/view-specializations')}>
            ← Back
          </button>
          <h2 className="cw-page-title mb-0">
            Doctors — <span className="cw-badge">{code}</span>
          </h2>
        </div>

        {errorMsg && <div className="alert alert-danger">{errorMsg}</div>}

        {doctors.length > 0 ? (
          <div className="table-responsive">
            <table className="table cw-table">
              <thead>
                <tr>
                  <th>Doctor ID</th>
                  <th>Doctor Name</th>
                  <th>Specialization Date</th>
                </tr>
              </thead>
              <tbody>
                {doctors.map(d => (
                  <tr key={d.DoctorID}>
                    <td>{d.DoctorID}</td>
                    <td>{d.DoctorName}</td>
                    <td>{d.SpecializationDate ? new Date(d.SpecializationDate).toLocaleDateString('en-IN') : 'N/A'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          !errorMsg && <p className="text-muted">No doctors found for this specialization.</p>
        )}
      </div>
    </div>
  );
};

export default DoctorsBySpecialization;
