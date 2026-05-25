import { Response } from 'express';
import { AuthRequest } from '../middleware/auth';
import MedicalRecord from '../models/MedicalRecord';
import User, { UserRole } from '../models/User';

export const createMedicalRecord = async (req: AuthRequest, res: Response) => {
    try {
        const { patientId, diagnosis, treatmentPlan, prescriptions, vitals } = req.body;
        const doctorId = req.user?.id;

        if (req.user?.role !== UserRole.DOCTOR) {
            return res.status(403).json({ message: 'Only doctors can create medical records' });
        }

        const record = await MedicalRecord.create({
            patientId: patientId as string,
            doctorId: doctorId as string,
            diagnosis,
            treatmentPlan,
            prescriptions,
            vitals
        });

        res.status(201).json(record);
    } catch (error) {
        res.status(500).json({ message: 'Internal server error', error });
    }
};

export const getPatientHistory = async (req: AuthRequest, res: Response) => {
    try {
        const { patientId } = req.params;
        const userId = req.user?.id;
        const role = req.user?.role;

        // A patient can only see their own records. A doctor can see records of patients.
        if (role === UserRole.PATIENT && userId !== patientId) {
            return res.status(403).json({ message: 'Unauthorized access to medical records' });
        }

        const records = await MedicalRecord.findAll({
            where: { patientId: patientId as string },
            include: [
                { model: User, as: 'doctor', attributes: ['id', 'name'] }
            ],
            order: [['createdAt', 'DESC']]
        });

        res.status(200).json(records);
    } catch (error) {
        res.status(500).json({ message: 'Internal server error', error });
    }
};

export const getMyRecords = async (req: AuthRequest, res: Response) => {
    try {
        const userId = req.user?.id;

        const records = await MedicalRecord.findAll({
            where: { patientId: userId },
            include: [
                { model: User, as: 'doctor', attributes: ['id', 'name'] }
            ],
            order: [['createdAt', 'DESC']]
        });

        res.status(200).json(records);
    } catch (error) {
        res.status(500).json({ message: 'Internal server error', error });
    }
};
