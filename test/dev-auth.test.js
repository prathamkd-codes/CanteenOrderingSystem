import test from 'node:test';
import assert from 'node:assert/strict';
import {canBypassStaffOtp} from '../server/dev-auth.js';

const staff={email:'staff@dbit.local',role:'canteen_staff'};
const enabled={NODE_ENV:'development',LOCAL_STAFF_AUTH_BYPASS:'true'};

test('allows bypass only for the configured staff account from loopback in development',()=>{
  assert.equal(canBypassStaffOtp(staff,'127.0.0.1',enabled),true);
  assert.equal(canBypassStaffOtp(staff,'::1',enabled),true);
});

test('rejects bypass in production, without opt-in, for remote clients, or non-staff',()=>{
  assert.equal(canBypassStaffOtp(staff,'127.0.0.1',{...enabled,NODE_ENV:'production'}),false);
  assert.equal(canBypassStaffOtp(staff,'127.0.0.1',{NODE_ENV:'development'}),false);
  assert.equal(canBypassStaffOtp(staff,'192.168.1.20',enabled),false);
  assert.equal(canBypassStaffOtp({email:'student@example.com',role:'student'},'127.0.0.1',enabled),false);
  assert.equal(canBypassStaffOtp({email:'other@example.com',role:'canteen_staff'},'127.0.0.1',enabled),false);
});
