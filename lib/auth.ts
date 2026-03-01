// Server-side Authentication Utilities
// Dit bestand bevat functies voor het beveiligen van API routes

import { NextRequest, NextResponse } from "next/server";

/**
 * Verifies admin authentication from request headers
 * @param request - The Next.js request object
 * @returns NextResponse with 401 if unauthorized, null if authorized
 */
export function verifyAdminAuth(request: NextRequest): NextResponse | null {
  const authHeader = request.headers.get("x-admin-auth");
  const adminPin = process.env.ADMIN_PIN;

  console.log("Auth verification:", {
    hasAuthHeader: !!authHeader,
    authHeaderLength: authHeader?.length,
    hasAdminPin: !!adminPin,
    adminPinLength: adminPin?.length,
    url: request.url,
  });

  if (!adminPin) {
    console.error("ADMIN_PIN not configured in environment variables!");
    return NextResponse.json(
      { error: "Server configuration error" },
      { status: 500 },
    );
  }

  if (!authHeader) {
    console.error("No auth header provided");
    return NextResponse.json(
      { error: "Unauthorized - Admin authentication required" },
      { status: 401 },
    );
  }

  // Verify PIN
  if (authHeader !== adminPin) {
    console.error("PIN mismatch:", {
      provided: authHeader?.slice(0, 2) + "***",
      expected: adminPin?.slice(0, 2) + "***",
    });
    return NextResponse.json(
      { error: "Unauthorized - Invalid credentials" },
      { status: 401 },
    );
  }

  console.log("Auth successful");
  // Authentication successful
  return null;
}

/**
 * Validates required environment variables
 */
export function validateEnvVars() {
  const required = [
    "NEXT_PUBLIC_SUPABASE_URL",
    "NEXT_PUBLIC_SUPABASE_ANON_KEY",
    "SUPABASE_SERVICE_ROLE_KEY",
    "ADMIN_PIN",
  ];

  const missing = required.filter((key) => !process.env[key]);

  if (missing.length > 0) {
    throw new Error(
      `Missing required environment variables: ${missing.join(", ")}`,
    );
  }
}

/**
 * Rate limiting map (simple in-memory implementation)
 * In production, use Redis or similar
 */
const rateLimitMap = new Map<string, { count: number; resetTime: number }>();

/**
 * Simple rate limiter
 * @param identifier - Usually IP address or user ID
 * @param maxRequests - Maximum requests allowed
 * @param windowMs - Time window in milliseconds
 */
export function rateLimit(
  identifier: string,
  maxRequests: number = 10,
  windowMs: number = 60000,
): boolean {
  const now = Date.now();
  const record = rateLimitMap.get(identifier);

  if (!record || now > record.resetTime) {
    rateLimitMap.set(identifier, {
      count: 1,
      resetTime: now + windowMs,
    });
    return true;
  }

  if (record.count >= maxRequests) {
    return false;
  }

  record.count++;
  return true;
}

/**
 * Get client IP address from request
 */
export function getClientIp(request: NextRequest): string {
  return (
    request.headers.get("x-forwarded-for")?.split(",")[0] ||
    request.headers.get("x-real-ip") ||
    "unknown"
  );
}
