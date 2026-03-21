// src/components/ViewTodaysSurgery.js
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getSurgeriesForToday } from '../services/CureWellService';

const ViewTodaysSurgery = () => {
  const [surgeryList, setSurgeryList] = useState(null);
  const [errorMsg,    setErrorMsg]    = useState('');
  const [showMsgDiv,  setShowMsgDiv]  = useState(false);
  const navigate = useNavigate();

  useEffect(() => { getTodaySurgery(); }, []);

  const getTodaySurgery = () => {
    getSurgeriesForToday()
      .then(res => {
        setSurgeryList(res.data);
        setShowMsgDiv(true);
        console.log("Today's Surgery Fetched Successfully");
      })
      .catch(() => {
        setSurgeryList(null);
        setErrorMsg('Some error occurred');
      });
  };

  const editSurgery = (surgery) => {
    navigate(
      `/update-surgery/${surgery.SurgeryID}/${surgery.SurgeryCategory}/${surgery.SurgeryDate}/${surgery.StartTime}/${surgery.EndTime}/${surgery.DoctorID}`
    );
  };

  return (
    <div className="cw-page-container">
      <div className="cw-card">
        <h2 className="cw-page-title">View Today's Surgery</h2>

        {errorMsg && <div className="alert alert-danger">{errorMsg}</div>}

        {showMsgDiv && surgeryList && surgeryList.length > 0 ? (
          <div className="table-responsive">
            <table className="table cw-table">
              <thead>
                <tr>
                  <th>Surgery ID</th>
                  <th>Doctor ID</th>
                  <th>Surgery Date</th>
                  <th>Start Time</th>
                  <th>End Time</th>
                  <th>Category</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {surgeryList.map(s => (
                  <tr key={s.SurgeryID}>
                    <td>{s.SurgeryID}</td>
                    <td>{s.DoctorID}</td>
                    <td>{s.SurgeryDate}</td>
                    <td>{s.StartTime}</td>
                    <td>{s.EndTime}</td>
                    <td><span className="cw-badge">{s.SurgeryCategory}</span></td>
                    <td>
                      <button
                        className="btn cw-btn-outline btn-sm"
                        onClick={() => editSurgery(s)}
                      >
                        Edit Surgery Time
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          showMsgDiv && !errorMsg && (
            <div className="cw-empty-state">
              <div className="cw-empty-icon">🏥</div>
              <p>No surgeries scheduled for today.</p>
            </div>
          )
        )}

        {!surgeryList && !errorMsg && (
          <p className="text-muted">Loading today's surgeries…</p>
        )}
      </div>
    </div>
  );
};

export default ViewTodaysSurgery;
