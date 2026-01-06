import http from "./http";

export interface PatientPayload {
  firstName: string;
  lastName: string;
  age: number;
  gender: "Male" | "Female" | "Other";
  address: string;
  contactNumber: string;
  medicalHistory?: string;
}

export interface Patient extends PatientPayload {
  _id: string;
  createdAt: string;
  updatedAt: string;
}

export function registerPatient(patientData: PatientPayload) {
  return http.post("/patients/register", patientData);
}

export function fetchPatients() {
  return http.get<Patient[]>("/patients");
}
