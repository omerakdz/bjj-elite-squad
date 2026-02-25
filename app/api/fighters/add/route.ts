import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase";
import { verifyAdminAuth } from "@/lib/auth";

export async function POST(request: NextRequest) {
  // Verify admin authentication
  const authError = await verifyAdminAuth(request);
  if (authError) return authError;

  try {
    const body = await request.json();
    const { category, data } = body;

    // Validate required fields
    if (!category || !data) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 },
      );
    }

    if (category !== "kids" && category !== "adults") {
      return NextResponse.json({ error: "Invalid category" }, { status: 400 });
    }

    const { name, age, belt, weightClass, specialty, image } = data;

    if (!name || !age || !belt || !weightClass || !specialty) {
      return NextResponse.json(
        { error: "Missing fighter data fields" },
        { status: 400 },
      );
    }

    // Get the highest fighter_id for this category
    const { data: maxFighter } = await supabaseAdmin
      .from("fighters")
      .select("fighter_id")
      .eq("category", category)
      .order("fighter_id", { ascending: false })
      .limit(1)
      .single();

    const newFighterId = (maxFighter?.fighter_id || 0) + 1;

    // Insert new fighter
    const { data: newFighter, error } = await supabaseAdmin
      .from("fighters")
      .insert({
        fighter_id: newFighterId,
        category,
        name,
        age,
        belt,
        weight_class: weightClass,
        specialty,
        image: image || null,
      })
      .select()
      .single();

    if (error) {
      console.error("Supabase error:", error);
      return NextResponse.json(
        { error: "Database error: " + error.message },
        { status: 500 },
      );
    }

    return NextResponse.json({
      success: true,
      message: "Fighter added successfully",
      data: newFighter,
    });
  } catch (error) {
    console.error("Error adding fighter:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}
