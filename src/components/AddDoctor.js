// src/components/AddDoctor.js
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { addDoctor } from '../services/CureWellService';

const AddDoctor = () => {
  const [doctorName,  setDoctorName]  = useState('');
  const [touched,     setTouched]     = useState(false);
  const [status,      setStatus]      = useState(null);
  const [showDiv,     setShowDiv]     = useState(false);
  const [msg,         setMsg]         = useState('');
  const [errorAddMsg, setErrorAddMsg] = useState('');
  const navigate = useNavigate();

  const handleAddDoctor = () => {
    setTouched(true);
    if (!doctorName.trim()) return;

    addDoctor(doctorName)
      .then(res => {
        const st = res.data;
        setStatus(st);
        setShowDiv(true);
        if (st) {
          setMsg('Doctor successfully added');
          setErrorAddMsg('');
          setDoctorName('');
          setTouched(false);
        } else {
          setMsg('Some error occurred');
        }
        console.log('Add doctor completed');
      })
      .catch(() => {
        setErrorAddMsg('Some error occurred');
        setMsg('Some error occurred');
      });
  };

  return (
    <div className="cw-page-container">
      <div className="cw-card cw-card-narrow">
        <h2 className="cw-page-title">Add a New Doctor</h2>

        <div className="cw-form-group">
          <label className="cw-label">Doctor Name</label>
          <input
            type="text"
            className={`form-control cw-input ${touched && !doctorName.trim() ? 'is-invalid' : ''}`}
            value={doctorName}
            onChange={e => setDoctorName(e.target.value)}
            onBlur={() => setTouched(true)}
            placeholder="Enter doctor name"
          />
          {touched && !doctorName.trim() && (
            <div className="invalid-feedback">Name is required</div>
          )}
        </div>

        {showDiv && msg && (
          <div className={`cw-status-msg ${status ? 'cw-status-success' : 'cw-status-error'}`}>
            {msg}
          </div>
        )}

        <div className="d-flex gap-3 mt-4">
          <button className="btn cw-btn-primary" onClick={handleAddDoctor}>
            Add Doctor
          </button>
          <button className="btn cw-btn-ghost" onClick={() => navigate('/view-doctors')}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddDoctor;
