import mongoose from 'mongoose';
import SpecialContract from './models/SpecialContract.ts';
import Product from './models/Product.ts';
import WorkOrder from './models/WorkOrder.ts';
import { generateWorkOrdersForContract } from './app/lib/actions/contracts.ts';

mongoose.connect('mongodb+srv://hamza_admin:To7a2015AbTo7amza@cluster0.nnrm8hu.mongodb.net/orcaflow_db?appName=Cluster0').then(async () => {
    try {
        const res = await generateWorkOrdersForContract('69f2aea4b1ee921bf693dbad');
        console.log("Result:", res);
        const c = await SpecialContract.findById('69f2aea4b1ee921bf693dbad');
        console.log("Contract WO IDs:", c.workOrderIds);
    } catch(e) {
        console.error("Error:", e);
    }
    process.exit(0);
});
