import mongoose from "mongoose";


const DonorSchema = new mongoose.Schema({
name: String,
mobile: String,
location: String,
bloodGroup: String,
email: String,
lastDonated: Date,
}, { timestamps: true });


export default mongoose.models.Donor || mongoose.model("Donor", DonorSchema);