import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { getSurgeriesForToday } from '../services/CureWellService';

const ViewTodaysSurgery = () => {
  const [surgeryList, setSurgeryList] = useState([]);
  const [errorMsg, setErrorMsg] = useState('');
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    getTodaySurgery();
  }, [location]);

  const getTodaySurgery = () => {
    getSurgeriesForToday()
      .then(res => {
        setSurgeryList(res.data);
        console.log("Today's Surgery Fetched Successfully");
      })
      .catch(err => {
        setErrorMsg('Some error occurred');
      });
  };

  const editSurgery = (surgery) => {
    navigate(`/update-surgery/${surgery.SurgeryID}/${surgery.SurgeryCategory}/${surgery.SurgeryDate}/${surgery.StartTime}/${surgery.EndTime}/${surgery.DoctorID}`);
  };

  return (
    <div>
      <h3>View Today's Surgery</h3>

      {errorMsg && <div className="alert alert-danger">{errorMsg}</div>}

      {surgeryList.length === 0 && <p>No surgeries today</p>}

      <table className="table table-bordered">
        <thead className="table-dark">
          <tr>
            <th>Surgery Id</th>
            <th>Doctor Id</th>
            <th>Surgery Date</th>
            <th>Start Time</th>
            <th>End Time</th>
            <th>Surgery Category</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {surgeryList.map((s, index) => (
            <tr key={index}>
              <td>{s.SurgeryID}</td>
              <td>{s.DoctorID}</td>
              <td>{new Date(s.SurgeryDate).toLocaleDateString('en-IN')}</td>
              <td>{s.StartTime}</td>
              <td>{s.EndTime}</td>
              <td>{s.SurgeryCategory}</td>
              <td>
                <button
                  className="btn btn-primary btn-sm"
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
  );
};

export default ViewTodaysSurgery;