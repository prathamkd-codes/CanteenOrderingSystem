import 'dotenv/config';
import mongoose from 'mongoose';
import {seedMenu} from './seed-data.js';
import {User} from './models.js';

await mongoose.connect(process.env.MONGODB_URI||'mongodb://127.0.0.1:27017/dbit_canteen');
await seedMenu();
if(process.env.STAFF_EMAIL&&process.env.STAFF_NAME){
  const email=process.env.STAFF_EMAIL.toLowerCase();
  await User.updateOne({email},{$set:{email,fullName:process.env.STAFF_NAME,role:'canteen_staff',isVerified:true}},{upsert:true});
}
console.log('Menu seeded.');
await mongoose.disconnect();
