import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase";
import { verifyAdminAuth } from "@/lib/auth";

export async function DELETE(request: NextRequest) {
  // Verify admin authentication
  const authError = await verifyAdminAuth(request);
  if (authError) return authError;

  try {
    const { searchParams } = new URL(request.url);
    const fighterId = searchParams.get("fighterId");
    const category = searchParams.get("category");

    if (!fighterId || !category) {
      return NextResponse.json(
        { error: "Fighter ID and category are required" },
        { status: 400 },
      );
    }

    if (category !== "kids" && category !== "adults") {
      return NextResponse.json({ error: "Invalid category" }, { status: 400 });
    }

    const { error } = await supabaseAdmin
      .from("fighters")
      .delete()
      .eq("fighter_id", fighterId)
      .eq("category", category);

    if (error) {
      console.error("Supabase error:", error);
      return NextResponse.json(
        { error: "Database error: " + error.message },
        { status: 500 },
      );
    }

    return NextResponse.json({
      success: true,
      message: "Fighter deleted successfully",
    });
  } catch (error) {
    console.error("Error deleting fighter:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}
