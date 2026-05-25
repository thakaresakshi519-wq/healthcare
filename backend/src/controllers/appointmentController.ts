import { Response } from 'express';
import { AuthRequest } from '../middleware/auth';
import Appointment, { AppointmentStatus } from '../models/Appointment';
import User, { UserRole } from '../models/User';

export const createAppointment = async (req: AuthRequest, res: Response) => {
    try {
        const { doctorId, appointmentDate, reason } = req.body;
        const patientId = req.user?.id;

        if (!patientId) {
            return res.status(401).json({ message: 'User not authenticated' });
        }

        // Verify doctor exists and is actually a doctor
        const doctor = await User.findByPk(doctorId as string);
        if (!doctor || doctor.role !== UserRole.DOCTOR) {
            return res.status(404).json({ message: 'Doctor not found' });
        }

        const appointment = await Appointment.create({
            patientId: patientId as string,
            doctorId: doctorId as string,
            appointmentDate,
            reason,
            status: AppointmentStatus.PENDING
        });

        res.status(201).json(appointment);
    } catch (error) {
        res.status(500).json({ message: 'Internal server error', error });
    }
};

export const getMyAppointments = async (req: AuthRequest, res: Response) => {
    try {
        const userId = req.user?.id;
        const role = req.user?.role;

        let appointments;
        if (role === UserRole.DOCTOR) {
            appointments = await Appointment.findAll({
                where: { doctorId: userId },
                include: [
                    { model: User, as: 'patient', attributes: ['id', 'name', 'email'] }
                ],
                order: [['appointmentDate', 'ASC']]
            });
        } else {
            appointments = await Appointment.findAll({
                where: { patientId: userId },
                include: [
                    { model: User, as: 'doctor', attributes: ['id', 'name', 'email'] }
                ],
                order: [['appointmentDate', 'ASC']]
            });
        }

        res.status(200).json(appointments);
    } catch (error) {
        res.status(500).json({ message: 'Internal server error', error });
    }
};

export const updateAppointmentStatus = async (req: AuthRequest, res: Response) => {
    try {
        const { id } = req.params;
        const { status, notes } = req.body;
        const userId = req.user?.id;

        const appointment = await Appointment.findByPk(id as string);
        if (!appointment) {
            return res.status(404).json({ message: 'Appointment not found' });
        }

        // Only allow updating if the user is the doctor or the patient (and for specific statuses)
        if (appointment.doctorId !== userId && appointment.patientId !== userId) {
            return res.status(403).json({ message: 'Unauthorized' });
        }

        appointment.status = status;
        if (notes) appointment.notes = notes;
        await appointment.save();

        res.status(200).json(appointment);
    } catch (error) {
        res.status(500).json({ message: 'Internal server error', error });
    }
};
