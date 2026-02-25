import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";
import { KIDS_FIGHTERS, ADULT_FIGHTERS } from "@/lib/constants";

// This route seeds the database with initial fighter data from constants
export async function POST(request: NextRequest) {
  try {
    // Check if data already exists
    const { data: existingData, error: checkError } = await supabase
      .from("fighters")
      .select("*");

    if (checkError) {
      console.error("Error checking existing data:", checkError);
      return NextResponse.json(
        { error: "Database error: " + checkError.message },
        { status: 500 },
      );
    }

    if (existingData && existingData.length > 0) {
      return NextResponse.json(
        { error: "Database already contains fighter data", count: existingData.length },
        { status: 400 },
      );
    }

    // Prepare kids fighters
    const kidsData = KIDS_FIGHTERS.map((fighter) => ({
      fighter_id: fighter.id,
      category: "kids",
      name: fighter.name,
      age: fighter.age,
      belt: fighter.belt,
      weight_class: fighter.weightClass,
      specialty: fighter.specialty,
      image: fighter.image,
    }));

    // Prepare adults fighters
    const adultsData = ADULT_FIGHTERS.map((fighter) => ({
      fighter_id: fighter.id,
      category: "adults",
      name: fighter.name,
      age: fighter.age,
      belt: fighter.belt,
      weight_class: fighter.weightClass,
      specialty: fighter.specialty,
      image: fighter.image,
    }));

    // Insert all data
    const allData = [...kidsData, ...adultsData];
    const { error } = await supabase.from("fighters").insert(allData);

    if (error) {
      console.error("Supabase error:", error);
      return NextResponse.json(
        { error: "Database error: " + error.message },
        { status: 500 },
      );
    }

    return NextResponse.json({
      success: true,
      message: `Successfully seeded ${allData.length} fighters`,
      count: {
        kids: kidsData.length,
        adults: adultsData.length,
        total: allData.length,
      },
    });
  } catch (error) {
    console.error("Error seeding fighters:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}

// GET endpoint to check seed status
export async function GET() {
  try {
    const { count, error } = await supabase
      .from("fighters")
      .select("*", { count: "exact", head: true });

    if (error) {
      return NextResponse.json(
        { error: "Database error: " + error.message },
        { status: 500 },
      );
    }

    return NextResponse.json({
      seeded: (count || 0) > 0,
      count: count || 0,
    });
  } catch (error) {
    console.error("Error checking seed status:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}
