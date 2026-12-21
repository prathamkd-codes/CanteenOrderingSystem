import 'dotenv/config';
import mongoose from 'mongoose';
import {seedMenu} from './seed-data.js';
import {User} from './models.js';

await mongoose.connect(process.env.MONGODB_URI||'mongodb://127.0.0.1:27017/dbit_canteen');
await seedMenu();
const email=(process.env.STAFF_EMAIL||'staff@dbit.local').trim().toLowerCase();
const fullName=(process.env.STAFF_NAME||'Canteen Staff').trim();
await User.updateOne({email},{$set:{email,fullName,role:'canteen_staff',isVerified:true}},{upsert:true});
console.log('Menu seeded.');
await mongoose.disconnect();
