import mongoose from 'mongoose';
import dns from 'dns';

// EXTREME BYPASS: Force Node.js to use Google's un-censored Public DNS exclusively for MongoDB's SRV lookup!
// This explicitly hacks around your physical ISP internet blocking `querySrv` natively!
dns.setServers(['8.8.8.8', '8.8.4.4']);

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  throw new Error('Please define the MONGODB_URI environment variable inside .env.local');
}

let cached = (global as any).mongoose;

if (!cached) {
  cached = (global as any).mongoose = { conn: null, promise: null };
}

async function dbConnect() {
  if (cached.conn) {
    return cached.conn;
  }

  if (!cached.promise) {
    const opts = { 
       bufferCommands: false,
       // Force IPv4: Node 18+ often defaults to IPv6 which brutally crashes MongoDB Atlas SRV resolutions (ECONNREFUSED)
       family: 4, 
       serverSelectionTimeoutMS: 5000 
    };
    cached.promise = mongoose.connect(MONGODB_URI!, opts).then((mongoose) => mongoose);
  }
  
  cached.conn = await cached.promise;
  return cached.conn;
}

export default dbConnect;
