import { Schema, model, models } from 'mongoose';

const CompanySettingsSchema = new Schema({
  companyName: { type: String, required: true },
  companyLogoUrl: { type: String, default: "" },
  taxNumber: { type: String, default: "" },
  commercialRegister: { type: String, default: "" },
  contactPhone: { type: String, default: "" },
  contactEmail: { type: String, default: "" },
  address: { type: String, default: "" },
  installationDate: { type: Date, default: Date.now },
  isLicensed: { type: Boolean, default: false },
  licenseKey: { type: String, default: "" },
  activatedAt: { type: Date },
  popupAds: [{
    isActive: { type: Boolean, default: false },
    imageUrl: { type: String },
    title: { type: String },
    message: { type: String },
  }]
}, { timestamps: true });

// Singleton enforcement during access is easier in actions, 
// but we only need one record for the system globally.
export default models.CompanySettings || model('CompanySettings', CompanySettingsSchema);
