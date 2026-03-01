import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const category = searchParams.get("category");

    // Build query with sorting by fighter_id
    let query = supabase
      .from("fighters")
      .select("*")
      .order("fighter_id", { ascending: true });

    if (category) {
      if (category !== "kids" && category !== "adults") {
        return NextResponse.json(
          { error: "Invalid category" },
          { status: 400 },
        );
      }
      query = query.eq("category", category);
    }

    const { data, error } = await query;

    if (error) {
      console.error("Supabase error:", error);
      return NextResponse.json(
        { error: "Database error: " + error.message },
        { status: 500 },
      );
    }

    // Transform data to match frontend format
    const transformedData =
      data?.map((fighter) => ({
        id: fighter.fighter_id,
        name: fighter.name,
        age: fighter.age,
        belt: fighter.belt,
        weightClass: fighter.weight_class,
        specialty: fighter.specialty,
        image: fighter.image,
      })) || [];

    return NextResponse.json({
      success: true,
      data: transformedData,
    });
  } catch (error) {
    console.error("Error fetching fighters:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}
