// src/components/UpdateDoctor.js
import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { editDoctorDetails } from '../services/CureWellService';

const UpdateDoctor = () => {
  const { doctorId, doctorName: initName } = useParams();
  const [doctorName, setDoctorName] = useState(initName || '');
  const [touched,    setTouched]    = useState(false);
  const [errorMsg,   setErrorMsg]   = useState('');
  const navigate = useNavigate();

  const handleEditDoctorDetails = () => {
    setTouched(true);
    if (!doctorName.trim()) return;

    editDoctorDetails(doctorId, doctorName)
      .then(res => {
        const status = res.data;
        if (status) {
          alert("Doctor's name updated successfully!");
          navigate('/view-doctors');
        } else {
          alert("Doctor's name not updated");
          navigate('/view-doctors');
        }
        console.log('Updated doctor details successfully.');
      })
      .catch(() => {
        setErrorMsg('Some error occurred');
        alert('Some error occurred');
        navigate('/view-doctors');
      });
  };

  return (
    <div className="cw-page-container">
      <div className="cw-card cw-card-narrow">
        <h2 className="cw-page-title">Update Doctor</h2>
        <p className="cw-subtitle">All fields are mandatory</p>

        <div className="cw-form-group">
          <label className="cw-label">Doctor ID</label>
          <input
            type="text"
            className="form-control cw-input cw-input-readonly"
            value={doctorId}
            readOnly
          />
        </div>

        <div className="cw-form-group">
          <label className="cw-label">Doctor Name</label>
          <input
            type="text"
            className={`form-control cw-input ${touched && !doctorName.trim() ? 'is-invalid' : ''}`}
            value={doctorName}
            onChange={e => setDoctorName(e.target.value)}
            onBlur={() => setTouched(true)}
            placeholder="Enter new name"
          />
          {touched && !doctorName.trim() && (
            <div className="invalid-feedback">Name is required</div>
          )}
        </div>

        {errorMsg && <div className="alert alert-danger mt-2">{errorMsg}</div>}

        <div className="d-flex gap-3 mt-4">
          <button className="btn cw-btn-primary" onClick={handleEditDoctorDetails}>
            Update
          </button>
          <button className="btn cw-btn-ghost" onClick={() => navigate('/view-doctors')}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default UpdateDoctor;
