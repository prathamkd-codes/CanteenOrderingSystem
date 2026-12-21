import test from 'node:test';
import assert from 'node:assert/strict';
import {otpDeliveryAddress} from '../server/email.js';

test('routes OTP for the configured staff login to its delivery inbox',()=>{
  assert.equal(otpDeliveryAddress(
    {email:'staff@dbit.local',role:'canteen_staff'},
    {STAFF_EMAIL:'staff@dbit.local',STAFF_OTP_EMAIL:'staff@example.com'}
  ),'staff@example.com');
});

test('does not redirect student or unrelated staff OTPs',()=>{
  const env={STAFF_EMAIL:'staff@dbit.local',STAFF_OTP_EMAIL:'staff@example.com'};
  assert.equal(otpDeliveryAddress({email:'student@example.com',role:'student'},env),'student@example.com');
  assert.equal(otpDeliveryAddress({email:'other@example.com',role:'canteen_staff'},env),'other@example.com');
});

test('keeps the login email as recipient when no staff inbox is configured',()=>{
  assert.equal(otpDeliveryAddress(
    {email:'staff@dbit.local',role:'canteen_staff'},
    {STAFF_EMAIL:'staff@dbit.local'}
  ),'staff@dbit.local');
});

test('rejects production OTP delivery to a .local staff address without a real inbox',()=>{
  assert.throws(()=>otpDeliveryAddress(
    {email:'staff@dbit.local',role:'canteen_staff'},
    {NODE_ENV:'production'}
  ),/STAFF_OTP_EMAIL/);
});
