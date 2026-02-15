import mongoose, { Schema, Document, Model } from 'mongoose';

interface IPerson {
  name: string;
  fatherName: string;
  address: string;
  uid: string;
  photoUrl?: string;
}

export interface IDocument extends Document {
  entryNumber: string;
  registrationYear: string;
  bookNumber: string;
  registrationDate: Date;
  sellers: IPerson[];
  buyers: IPerson[];
  witnesses: IPerson[];
  createdAt: Date;
  updatedAt: Date;
}

const PersonSchema = new Schema<IPerson>({
  name: { type: String, required: true },
  fatherName: { type: String, required: true },
  address: { type: String, required: true },
  uid: { type: String, required: true },
  photoUrl: { type: String, default: "" }, 
});

const DocumentSchema = new Schema<IDocument>(
  {
    entryNumber: { type: String, required: true },
    registrationYear: { type: String, default: new Date().getFullYear().toString() },
    bookNumber: { type: String, default: "1" },
    registrationDate: { type: Date, default: Date.now },
    
    sellers: [PersonSchema],
    buyers: [PersonSchema],
    witnesses: [PersonSchema],
  },
  { timestamps: true }
);

DocumentSchema.index({ entryNumber: 1 }); 
DocumentSchema.index({ "sellers.name": 1 });
DocumentSchema.index({ "buyers.name": 1 });

const DocModel: Model<IDocument> = mongoose.models.Document || mongoose.model<IDocument>('Document', DocumentSchema);

export default DocModel;