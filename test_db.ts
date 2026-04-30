import mongoose from 'mongoose';
import SpecialContract from './models/SpecialContract.ts';

mongoose.connect('mongodb+srv://hamza_admin:To7a2015AbTo7amza@cluster0.nnrm8hu.mongodb.net/orcaflow_db?appName=Cluster0').then(async () => {
    const invoiceId = '69f2af24b1ee921bf693dbea';
    const contract = await SpecialContract.findOne({ purchaseOrderId: invoiceId });
    console.log("Found contract?", !!contract);
    if (contract) console.log("Contract status:", contract.status);
    process.exit(0);
});
