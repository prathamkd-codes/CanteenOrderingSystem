import crypto from 'node:crypto';

export function normalizeCart(lines){
  if(!Array.isArray(lines)||lines.length===0)throw new Error('Your cart is empty.');
  const grouped={};
  for(const line of lines){
    const id=String(line?.id||'').toLowerCase();
    if(!/^[a-f\d]{24}$/i.test(id))throw new Error('A cart item is invalid. Refresh the menu.');
    const quantity=Number(line.quantity);
    const safeQuantity=Number.isFinite(quantity)?Math.max(1,Math.min(20,Math.floor(quantity))):1;
    grouped[id]=Math.min(20,(grouped[id]||0)+safeQuantity);
  }
  return grouped;
}

export function safeHexEqual(actual,expected){
  if(typeof actual!=='string'||typeof expected!=='string'||! /^[a-f\d]+$/i.test(actual)||! /^[a-f\d]+$/i.test(expected))return false;
  const a=Buffer.from(actual,'hex'),b=Buffer.from(expected,'hex');
  return a.length===b.length&&a.length>0&&crypto.timingSafeEqual(a,b);
}

export function campusBusinessDay(date=new Date()){
  return date.toLocaleDateString('en-CA',{timeZone:'Asia/Kolkata'});
}
