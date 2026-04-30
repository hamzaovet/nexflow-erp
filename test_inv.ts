import mongoose from 'mongoose';
import PurchaseInvoice from './models/PurchaseInvoice.ts';

mongoose.connect('mongodb://localhost:27017/orcaflow').then(async () => {
    const inv = await PurchaseInvoice.findById('69f2af24b1ee921bf693dbea');
    console.log(inv);
    process.exit(0);
});
