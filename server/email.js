export function otpDeliveryAddress(user, env=process.env){
  const email=String(user.email||'').trim().toLowerCase();
  if(user.role!=='canteen_staff')return email;
  const staffEmail=String(env.STAFF_EMAIL||'staff@dbit.local').trim().toLowerCase();
  const staffOtpEmail=String(env.STAFF_OTP_EMAIL||'').trim().toLowerCase();
  if(staffEmail===email&&staffOtpEmail)return staffOtpEmail;
  if(env.NODE_ENV==='production'&&email.endsWith('.local')){
    throw new Error('Set STAFF_OTP_EMAIL to a real inbox to deliver staff OTPs for .local logins.');
  }
  return email;
}
