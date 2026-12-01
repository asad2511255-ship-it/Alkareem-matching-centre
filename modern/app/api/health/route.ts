import { NextResponse } from "next/server";
export const runtime = "nodejs";
export async function GET() { return NextResponse.json({status:"ok",application:"Alkareem Matching Centre",runtime:process.version}); }