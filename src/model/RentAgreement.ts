import mongoose, { Schema, Document } from 'mongoose';

export interface IRentAgreement extends Document {
  executionPlace: string;
  executionDate: Date;
  
  owner: { name: string; fatherName: string; address: string };
  tenant: { name: string; fatherName: string; officeAddress: string; permanentAddress: string };
  
  propertyAddress: string;
  bedrooms: string;
  startDate: Date;
  endDate: Date;
  monthlyRent: number;
  maintenanceFee: number;
  
  securityAmount: number;
  chequeNo: string;
  chequeDate: Date;
  
  fans: number;
  lights: number;
  geysers: number;
  mirrors: number;
  
  witness1: { name: string; address: string };
  witness2: { name: string; address: string };
}

const RentAgreementSchema = new Schema<IRentAgreement>({
  executionPlace: { type: String, default: 'New Delhi' },
  executionDate: { type: Date, default: Date.now },
  
  owner: {
    name: { type: String, required: true },
    fatherName: String,
    address: String
  },
  tenant: {
    name: { type: String, required: true },
    fatherName: String,
    officeAddress: String,
    permanentAddress: String
  },
  
  propertyAddress: { type: String, required: true },
  bedrooms: { type: String, default: '2' },
  startDate: Date,
  endDate: Date,
  monthlyRent: { type: Number, required: true },
  maintenanceFee: { type: Number, default: 0 },
  
  securityAmount: { type: Number, default: 0 },
  chequeNo: String,
  chequeDate: Date,
  
  fans: { type: Number, default: 0 },
  lights: { type: Number, default: 0 },
  geysers: { type: Number, default: 0 },
  mirrors: { type: Number, default: 0 },
  
  witness1: { name: String, address: String },
  witness2: { name: String, address: String },
}, { timestamps: true });

const RentAgreementModel = mongoose.models.RentAgreement || mongoose.model<IRentAgreement>('RentAgreement', RentAgreementSchema);
export default RentAgreementModel;