import { Router } from 'express';
import { createAppointment, getMyAppointments, updateAppointmentStatus } from '../controllers/appointmentController';
import { authenticate, authorize } from '../middleware/auth';
import { UserRole } from '../models/User';

const router = Router();

router.post('/', authenticate, authorize([UserRole.PATIENT]), createAppointment);
router.get('/', authenticate, getMyAppointments);
router.patch('/:id', authenticate, updateAppointmentStatus);

export default router;
