// import mongoose from 'mongoose';

// const MONGODB_URI = process.env.MONGODB_URI as string;
// if (!MONGODB_URI) throw new Error('MONGODB_URI is not set');

// declare global {
//   // eslint-disable-next-line no-var
//   var _mongooseConn: Promise<typeof mongoose> | undefined;
// }

// export const connectDB = async () => {
//   if (!global._mongooseConn) {
//     global._mongooseConn = mongoose.connect(MONGODB_URI, {
//       dbName: 'ecom_inventory'
//     });
//   }
//   return global._mongooseConn;
// };
import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  throw new Error("❌ MONGODB_URI is not set. Did you define it in .env.local?");
}

// This is needed because Next.js hot reload can run this file multiple times
declare global {
  // eslint-disable-next-line no-var
  var mongooseConn: Promise<typeof mongoose> | undefined;
}

export const connectDB = async () => {
  if (!global.mongooseConn) {
    global.mongooseConn = mongoose.connect(MONGODB_URI, {
      dbName: "ecom_inventory",
    });
  }
  return global.mongooseConn;
};
