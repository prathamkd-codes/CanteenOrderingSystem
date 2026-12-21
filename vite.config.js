import 'dotenv/config';
import {defineConfig} from 'vite';
import react from '@vitejs/plugin-react';

const proxy={'/api':'http://127.0.0.1:4000','/socket.io':{target:'http://127.0.0.1:4000',ws:true}};
const host=process.env.LOCAL_STAFF_AUTH_BYPASS==='true'?'127.0.0.1':'0.0.0.0';

export default defineConfig({plugins:[react()],server:{host,proxy},preview:{host,proxy}});
