// middleware.ts or middleware.js
import { NextResponse } from "next/server";

export function middleware(req) {
  const res = NextResponse.next();

  // Check if 'user_ip' cookie exists
  const userIP = req.cookies.get("user_ip");
  // const isVerified = req.cookies.get("is_verified");
  if (!userIP) {
    const forwardedIP = req.headers.get("x-forwarded-for") || "0.0.0.0";
    res.cookies.set("user_ip", forwardedIP, {
      maxAge: 60 * 60 * 24 * 7, // 7 days
    });
  }

  // if (!isVerified) {
  //   res.cookies.set("is_verified", "false", {
  //     maxAge: 60, // 7 days
  //   });
  // }

  return res;
}

export const config = {
  matcher: ["/"],
};
