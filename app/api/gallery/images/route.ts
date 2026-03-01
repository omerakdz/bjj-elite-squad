import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase";
import { verifyAdminAuth } from "@/lib/auth";

// POST add image to section
export async function POST(request: NextRequest) {
  // Verify admin authentication
  const authError = await verifyAdminAuth(request);
  if (authError) return authError;

  try {
    const body = await request.json();
    const { sectionId, imageUrl, caption } = body;

    if (!sectionId || !imageUrl) {
      return NextResponse.json(
        { error: "Section ID and image URL are required" },
        { status: 400 },
      );
    }

    // Get the highest order_index for this section
    const { data: maxOrder } = await supabaseAdmin
      .from("gallery_images")
      .select("order_index")
      .eq("section_id", sectionId)
      .order("order_index", { ascending: false })
      .limit(1)
      .single();

    const newOrderIndex = (maxOrder?.order_index || 0) + 1;

    const { data, error } = await supabaseAdmin
      .from("gallery_images")
      .insert({
        section_id: sectionId,
        image_url: imageUrl,
        caption: caption || null,
        order_index: newOrderIndex,
      })
      .select()
      .single();

    if (error) {
      console.error("Supabase error:", error);
      return NextResponse.json(
        { error: "Failed to add image: " + error.message },
        { status: 500 },
      );
    }

    return NextResponse.json({
      success: true,
      data,
    });
  } catch (error) {
    console.error("Error adding image:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}

// DELETE image
export async function DELETE(request: NextRequest) {
  // Verify admin authentication
  const authError = await verifyAdminAuth(request);
  if (authError) return authError;

  try {
    const { searchParams } = new URL(request.url);
    const imageId = searchParams.get("id");

    if (!imageId) {
      return NextResponse.json(
        { error: "Image ID is required" },
        { status: 400 },
      );
    }

    const { error } = await supabaseAdmin
      .from("gallery_images")
      .delete()
      .eq("id", imageId);

    if (error) {
      console.error("Supabase error:", error);
      return NextResponse.json(
        { error: "Failed to delete image: " + error.message },
        { status: 500 },
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error deleting image:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}
