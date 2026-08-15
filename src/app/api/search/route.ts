import { NextResponse } from "next/server";
import { searchAll } from "@/lib/store";

export function GET(req: Request) {
  const q = new URL(req.url).searchParams.get("q") ?? "";
  return NextResponse.json(searchAll(q));
}
