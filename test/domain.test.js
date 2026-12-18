import test from 'node:test';
import assert from 'node:assert/strict';
import {normalizeCart,safeHexEqual,campusBusinessDay} from '../server/domain.js';

test('normalizes duplicate cart lines and caps each item at twenty',()=>{
  const id='64b000000000000000000001';
  assert.deepEqual(normalizeCart([{id,quantity:12},{id,quantity:12}]),{[id]:20});
});

test('rejects empty or malformed cart contents',()=>{
  assert.throws(()=>normalizeCart([]),/empty/i);
  assert.throws(()=>normalizeCart([{id:'bad',quantity:1}]),/invalid/i);
});

test('compares valid hex signatures safely and rejects malformed inputs',()=>{
  assert.equal(safeHexEqual('aabbcc','aabbcc'),true);
  assert.equal(safeHexEqual('aabbcc','aabbcd'),false);
  assert.equal(safeHexEqual('abc','abcd'),false);
  assert.equal(safeHexEqual('not-hex','not-hex'),false);
  assert.equal(safeHexEqual('💥','💥'),false);
});

test('assigns the canteen business date in India time',()=>{
  assert.equal(campusBusinessDay(new Date('2026-12-16T18:30:00.000Z')),'2026-12-17');
});
