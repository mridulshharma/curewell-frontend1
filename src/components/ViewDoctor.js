// src/components/ViewDoctor.js
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getDoctors, deleteDoctor } from '../services/CureWellService';

const ViewDoctor = () => {
  const [doctorList, setDoctorList] = useState(null);
  const [errorMsg,   setErrorMsg]   = useState('');
  const [showMsgDiv, setShowMsgDiv] = useState(false);
  const navigate = useNavigate();

  useEffect(() => { getDoctor(); }, []);

  const getDoctor = () => {
    getDoctors()
      .then(res => {
        setDoctorList(res.data);
        setShowMsgDiv(true);
        console.log('Doctors Fetched Successfully');
      })
      .catch(() => {
        setDoctorList(null);
        setErrorMsg('Some error occurred');
      });
  };

  const editDoctorDetails = (doctorId, doctorName) => {
    navigate(`/update-doctor/${doctorId}/${doctorName}`);
  };

  const removeDoctor = (doctorId, doctorName) => {
    deleteDoctor(doctorId)
      .then(res => {
        const status = res.data;
        if (status) {
          alert('Doctor detailed deleted successfully!');
          setShowMsgDiv(true);
        } else {
          alert(`Doctor's name not deleted`);
        }
        getDoctor();
      })
      .catch(() => {
        setErrorMsg('Some error occurred');
      });
  };

  return (
    <div className="cw-page-container">
      <div className="cw-card">
        <h2 className="cw-page-title">View Doctors</h2>

        {errorMsg && (
          <div className="alert alert-danger">{errorMsg}</div>
        )}

        {showMsgDiv && doctorList && (
          <div className="table-responsive">
            <table className="table cw-table">
              <thead>
                <tr>
                  <th>Doctor ID</th>
                  <th>Doctor Name</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {doctorList.map(doc => (
                  <tr key={doc.DoctorID}>
                    <td>{doc.DoctorID}</td>
                    <td>{doc.DoctorName}</td>
                    <td className="d-flex gap-2">
                      <button
                        className="btn cw-btn-outline btn-sm"
                        onClick={() => editDoctorDetails(doc.DoctorID, doc.DoctorName)}
                      >
                        Edit Doctor Details
                      </button>
                      <button
                        className="btn cw-btn-danger btn-sm"
                        onClick={() => removeDoctor(doc.DoctorID, doc.DoctorName)}
                      >
                        Remove Doctor
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {!doctorList && !errorMsg && (
          <p className="text-muted">Loading doctors…</p>
        )}
      </div>
    </div>
  );
};

export default ViewDoctor;
