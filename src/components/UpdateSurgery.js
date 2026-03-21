// src/components/UpdateSurgery.js
import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { editSurgery } from '../services/CureWellService';

const UpdateSurgery = () => {
  const { surgeryId, surgeryCategory, surgeryDate, startTime: initStart, endTime: initEnd, doctorId } =
    useParams();

  const [startTime,      setStartTime]      = useState(initStart || '');
  const [endTime,        setEndTime]        = useState(initEnd   || '');
  const [startTouched,   setStartTouched]   = useState(false);
  const [endTouched,     setEndTouched]     = useState(false);
  const [errorMsg,       setErrorMsg]       = useState('');
  const navigate = useNavigate();

  const validate = () => {
    setStartTouched(true);
    setEndTouched(true);
    if (!startTime || !endTime) return false;
    if (parseFloat(startTime) >= parseFloat(endTime)) {
      setErrorMsg('Start time must be less than end time.');
      return false;
    }
    setErrorMsg('');
    return true;
  };

  const handleEditSurgery = () => {
    if (!validate()) return;

    editSurgery(surgeryId, startTime, endTime)
      .then(res => {
        const status = res.data;
        if (status) {
          alert('Surgery details updated successfully!');
        } else {
          alert('Surgery details not updated');
        }
        navigate('/view-todays-surgery');
        console.log('Updated surgery details successfully.');
      })
      .catch(() => {
        setErrorMsg('Some error occurred');
        alert('Some error occurred');
        navigate('/view-todays-surgery');
      });
  };

  return (
    <div className="cw-page-container">
      <div className="cw-card cw-card-narrow">
        <h2 className="cw-page-title">Update Surgery</h2>

        {/* Read-only fields */}
        {[
          { label: 'Surgery ID',       value: surgeryId       },
          { label: 'Doctor ID',        value: doctorId        },
          { label: 'Surgery Date',     value: surgeryDate     },
          { label: 'Surgery Category', value: surgeryCategory },
        ].map(({ label, value }) => (
          <div className="cw-form-group" key={label}>
            <label className="cw-label">{label}</label>
            <input
              type="text"
              className="form-control cw-input cw-input-readonly"
              value={value}
              readOnly
            />
          </div>
        ))}

        {/* Start Time */}
        <div className="cw-form-group">
          <label className="cw-label">Start Time <span className="cw-hint">(24-hour format, e.g. 9.00)</span></label>
          <input
            type="number"
            step="0.01"
            className={`form-control cw-input ${startTouched && !startTime ? 'is-invalid' : ''}`}
            value={startTime}
            onChange={e => setStartTime(e.target.value)}
            onBlur={() => setStartTouched(true)}
            placeholder="e.g. 9.00"
          />
          {startTouched && !startTime && (
            <div className="invalid-feedback">Start time is required.</div>
          )}
        </div>

        {/* End Time */}
        <div className="cw-form-group">
          <label className="cw-label">End Time <span className="cw-hint">(24-hour format, e.g. 17.00)</span></label>
          <input
            type="number"
            step="0.01"
            className={`form-control cw-input ${endTouched && !endTime ? 'is-invalid' : ''}`}
            value={endTime}
            onChange={e => setEndTime(e.target.value)}
            onBlur={() => setEndTouched(true)}
            placeholder="e.g. 17.00"
          />
          {endTouched && !endTime && (
            <div className="invalid-feedback">End time is required.</div>
          )}
        </div>

        {errorMsg && <div className="alert alert-danger mt-2">{errorMsg}</div>}

        <div className="d-flex gap-3 mt-4">
          <button className="btn cw-btn-primary" onClick={handleEditSurgery}>
            Update
          </button>
          <button className="btn cw-btn-ghost" onClick={() => navigate('/view-todays-surgery')}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default UpdateSurgery;
