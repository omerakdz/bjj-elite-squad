import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const { pin } = await request.json();

    if (!pin) {
      return NextResponse.json(
        { error: "PIN is required" },
        { status: 400 }
      );
    }

    const adminPin = process.env.ADMIN_PIN || "1234";

    if (pin === adminPin) {
      return NextResponse.json({ 
        success: true,
        message: "Authentication successful"
      });
    }

    return NextResponse.json(
      { error: "Invalid PIN" },
      { status: 401 }
    );
  } catch (error) {
    console.error("Auth error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
