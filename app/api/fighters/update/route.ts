import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase";
// import { verifyAdminAuth } from "@/lib/auth"; // TIJDELIJK UITGESCHAKELD - Iedereen kan nu editen

export async function POST(request: NextRequest) {
  // TIJDELIJK UITGESCHAKELD - Verwijder commentaar om admin auth weer in te schakelen
  // const authError = await verifyAdminAuth(request);
  // if (authError) return authError;

  try {
    const body = await request.json();
    const { fighterId, category, data } = body;

    // Validate required fields
    if (!fighterId || !category || !data) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 },
      );
    }

    // Validate category
    if (category !== "kids" && category !== "adults") {
      return NextResponse.json({ error: "Invalid category" }, { status: 400 });
    }

    // Validate data fields
    const { name, age, belt, weightClass, specialty, image } = data;

    if (!name || !age || !belt || !weightClass || !specialty) {
      return NextResponse.json(
        { error: "Missing fighter data fields" },
        { status: 400 },
      );
    }

    // Update or insert fighter in Supabase
    const { data: existingFighter } = await supabaseAdmin
      .from("fighters")
      .select("*")
      .eq("fighter_id", fighterId)
      .eq("category", category)
      .single();

    let result;
    if (existingFighter) {
      // Update existing fighter
      result = await supabaseAdmin
        .from("fighters")
        .update({
          name,
          age,
          belt,
          weight_class: weightClass,
          specialty,
          image: image || existingFighter.image,
          updated_at: new Date().toISOString(),
        })
        .eq("fighter_id", fighterId)
        .eq("category", category)
        .select();
    } else {
      // Insert new fighter record
      result = await supabaseAdmin
        .from("fighters")
        .insert({
          fighter_id: fighterId,
          category,
          name,
          age,
          belt,
          weight_class: weightClass,
          specialty,
          image: image || null,
        })
        .select();
    }

    if (result.error) {
      console.error("Supabase error:", result.error);
      return NextResponse.json(
        { error: "Database error: " + result.error.message },
        { status: 500 },
      );
    }

    return NextResponse.json({
      success: true,
      message: "Fighter data updated successfully",
      data: result.data,
    });
  } catch (error) {
    console.error("Error updating fighter:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}
