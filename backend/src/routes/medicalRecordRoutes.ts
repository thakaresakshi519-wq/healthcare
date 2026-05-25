import { Router } from 'express';
import { createMedicalRecord, getPatientHistory, getMyRecords } from '../controllers/medicalRecordController';
import { authenticate, authorize } from '../middleware/auth';
import { UserRole } from '../models/User';

const router = Router();

// Only doctors can create records
router.post('/', authenticate, authorize([UserRole.DOCTOR]), createMedicalRecord);

// Patients can see their own records
router.get('/my', authenticate, authorize([UserRole.PATIENT]), getMyRecords);

// Doctors can see specific patient history
router.get('/patient/:patientId', authenticate, authorize([UserRole.DOCTOR]), getPatientHistory);

export default router;
