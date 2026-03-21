// src/components/ViewSpecialization.js
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getAllSpecializations } from '../services/CureWellService';

const ViewSpecialization = () => {
  const [specializationList, setSpecializationList] = useState(null);
  const [errorMsg,           setErrorMsg]           = useState('');
  const [showMsgDiv,         setShowMsgDiv]         = useState(false);
  const navigate = useNavigate();

  useEffect(() => { getSpecialization(); }, []);

  const getSpecialization = () => {
    getAllSpecializations()
      .then(res => {
        setSpecializationList(res.data);
        setShowMsgDiv(true);
        console.log('Specialization Fetched Successfully');
      })
      .catch(err => {
        setSpecializationList(null);
        setShowMsgDiv(true);
        setErrorMsg(err.message || 'Some error occurred');
      });
  };

  return (
    <div className="cw-page-container">
      <div className="cw-card">
        <h2 className="cw-page-title">View Specializations</h2>

        {errorMsg && <div className="alert alert-danger">{errorMsg}</div>}

        {showMsgDiv && specializationList && (
          <div className="table-responsive">
            <table className="table cw-table">
              <thead>
                <tr>
                  <th>Specialization Code</th>
                  <th>Specialization Name</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {specializationList.map(sp => (
                  <tr key={sp.SpecializationCode}>
                    <td>
                      <span className="cw-badge">{sp.SpecializationCode}</span>
                    </td>
                    <td>{sp.SpecializationName}</td>
                    <td>
                      <button
                        className="btn cw-btn-outline btn-sm"
                        onClick={() =>
                          navigate(`/doctors-by-specialization/${sp.SpecializationCode}`)
                        }
                      >
                        View Doctors
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {!specializationList && !errorMsg && (
          <p className="text-muted">Loading specializations…</p>
        )}
      </div>
    </div>
  );
};

export default ViewSpecialization;
