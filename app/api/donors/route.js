"use client";
import { connectDB } from "@/lib/db";
import Donor from "@/lib/models/Donor";


export async function POST(req) {
await connectDB();
const data = await req.json();
await Donor.create(data);
return Response.json({ success: true });
}