// src/services/CureWellService.js
import axios from 'axios';

const BASE_URL = 'http://localhost:5000/api';

const errorHandler = (error) => {
  console.error('CureWellService error:', error);
  throw error;
};

// ── Doctors ────────────────────────────────────
export const getDoctors = () =>
  axios.get(`${BASE_URL}/GetDoctors`).catch(errorHandler);

export const addDoctor = (doctorName) =>
  axios.post(`${BASE_URL}/AddDoctor`, { DoctorName: doctorName }).catch(errorHandler);

export const editDoctorDetails = (doctorId, doctorName) =>
  axios.put(`${BASE_URL}/UpdateDoctorDetails/${doctorId}`, { DoctorName: doctorName })
       .catch(errorHandler);

export const deleteDoctor = (doctorId) =>
  axios.delete(`${BASE_URL}/DeleteDoctor/${doctorId}`).catch(errorHandler);

// ── Specializations ────────────────────────────
export const getAllSpecializations = () =>
  axios.get(`${BASE_URL}/GetSpecializations`).catch(errorHandler);

export const getDoctorsBySpecialization = (code) =>
  axios.get(`${BASE_URL}/GetDoctorsBySpecialization/${code}`).catch(errorHandler);

// ── Surgeries ──────────────────────────────────
export const getSurgeriesForToday = () =>
  axios.get(`${BASE_URL}/GetAllSurgeryTypeForToday`).catch(errorHandler);

export const editSurgery = (surgeryId, startTime, endTime) =>
  axios.put(`${BASE_URL}/UpdateSurgery/${surgeryId}`, { StartTime: startTime, EndTime: endTime })
       .catch(errorHandler);
