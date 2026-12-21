export function canBypassStaffOtp(user,remoteAddress,env=process.env){
  const email=String(user?.email||'').trim().toLowerCase();
  const staffEmail=String(env.STAFF_EMAIL||'staff@dbit.local').trim().toLowerCase();
  const isLoopback=['127.0.0.1','::1','::ffff:127.0.0.1'].includes(remoteAddress);
  return env.NODE_ENV==='development'
    &&env.LOCAL_STAFF_AUTH_BYPASS==='true'
    &&isLoopback
    &&user?.role==='canteen_staff'
    &&email===staffEmail;
}
