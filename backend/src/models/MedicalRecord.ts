import { DataTypes, Model, InferAttributes, InferCreationAttributes, CreationOptional } from 'sequelize';
import sequelize from '../config/database';
import User from './User';

class MedicalRecord extends Model<InferAttributes<MedicalRecord>, InferCreationAttributes<MedicalRecord>> {
    declare id: CreationOptional<string>;
    declare patientId: string;
    declare doctorId: string;
    declare diagnosis: string;
    declare treatmentPlan: CreationOptional<string | null>;
    declare prescriptions: CreationOptional<any>; // Will store as JSON
    declare vitals: CreationOptional<any>; // { bp: string, sugar: string, etc }

    // Timestamps
    declare readonly createdAt: CreationOptional<Date>;
    declare readonly updatedAt: CreationOptional<Date>;
}

MedicalRecord.init({
    id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
    },
    patientId: {
        type: DataTypes.UUID,
        allowNull: false,
        references: {
            model: User,
            key: 'id',
        },
    },
    doctorId: {
        type: DataTypes.UUID,
        allowNull: false,
        references: {
            model: User,
            key: 'id',
        },
    },
    diagnosis: {
        type: DataTypes.TEXT,
        allowNull: false,
    },
    treatmentPlan: {
        type: DataTypes.TEXT,
        allowNull: true,
    },
    prescriptions: {
        type: DataTypes.JSONB,
        allowNull: true,
    },
    vitals: {
        type: DataTypes.JSONB,
        allowNull: true,
    },
    createdAt: {
        type: DataTypes.DATE,
    },
    updatedAt: {
        type: DataTypes.DATE,
    }
}, {
    sequelize,
    tableName: 'medical_records',
});

User.hasMany(MedicalRecord, { foreignKey: 'patientId', as: 'records' });
MedicalRecord.belongsTo(User, { foreignKey: 'patientId', as: 'patient' });
MedicalRecord.belongsTo(User, { foreignKey: 'doctorId', as: 'doctor' });

export default MedicalRecord;
