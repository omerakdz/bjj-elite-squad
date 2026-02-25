import { NextRequest, NextResponse } from "next/server";
import { supabase, supabaseAdmin } from "@/lib/supabase";
import { verifyAdminAuth } from "@/lib/auth";

// GET all gallery sections with their images
export async function GET() {
  try {
    const { data: sections, error: sectionsError } = await supabase
      .from("gallery_sections")
      .select("*")
      .order("order_index", { ascending: true });

    if (sectionsError) {
      console.error("Supabase error:", sectionsError);
      return NextResponse.json(
        { error: "Failed to fetch sections: " + sectionsError.message },
        { status: 500 },
      );
    }

    // Fetch images for each section
    const sectionsWithImages = await Promise.all(
      (sections || []).map(async (section) => {
        const { data: images, error: imagesError } = await supabase
          .from("gallery_images")
          .select("*")
          .eq("section_id", section.id)
          .order("order_index", { ascending: true });

        if (imagesError) {
          console.error("Images fetch error:", imagesError);
          return { ...section, images: [] };
        }

        return { ...section, images: images || [] };
      }),
    );

    return NextResponse.json({
      success: true,
      data: sectionsWithImages,
    });
  } catch (error) {
    console.error("Error fetching gallery:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}

// POST create new gallery section
export async function POST(request: NextRequest) {
  // Verify admin authentication
  const authError = await verifyAdminAuth(request);
  if (authError) return authError;

  try {
    const body = await request.json();
    const { title, description, images } = body;

    if (!title) {
      return NextResponse.json({ error: "Title is required" }, { status: 400 });
    }

    // Get the highest order_index
    const { data: maxOrder } = await supabaseAdmin
      .from("gallery_sections")
      .select("order_index")
      .order("order_index", { ascending: false })
      .limit(1)
      .single();

    const newOrderIndex = (maxOrder?.order_index || 0) + 1;

    // Create section
    const { data: section, error: sectionError } = await supabaseAdmin
      .from("gallery_sections")
      .insert({
        title,
        description,
        order_index: newOrderIndex,
      })
      .select()
      .single();

    if (sectionError) {
      console.error("Supabase error:", sectionError);
      return NextResponse.json(
        { error: "Failed to create section: " + sectionError.message },
        { status: 500 },
      );
    }

    // Add images if provided
    if (images && images.length > 0) {
      const imageData = images.map((img: any, index: number) => ({
        section_id: section.id,
        image_url: img.url,
        caption: img.caption || null,
        order_index: index,
      }));

      const { error: imagesError } = await supabaseAdmin
        .from("gallery_images")
        .insert(imageData);

      if (imagesError) {
        console.error("Images insert error:", imagesError);
      }
    }

    return NextResponse.json({
      success: true,
      data: section,
    });
  } catch (error) {
    console.error("Error creating gallery section:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}

// DELETE gallery section
export async function DELETE(request: NextRequest) {
  // Verify admin authentication
  const authError = await verifyAdminAuth(request);
  if (authError) return authError;

  try {
    const { sectionId } = await request.json();

    if (!sectionId) {
      return NextResponse.json(
        { error: "Section ID is required" },
        { status: 400 },
      );
    }

    // First, get all images from this section to delete from storage
    const { data: images } = await supabaseAdmin
      .from("gallery_images")
      .select("image_url")
      .eq("section_id", sectionId);

    // Delete images from storage
    if (images && images.length > 0) {
      for (const image of images) {
        try {
          // Extract path from URL
          const url = new URL(image.image_url);
          const pathMatch = url.pathname.match(
            /\/storage\/v1\/object\/public\/gallery\/(.+)/,
          );
          if (pathMatch && pathMatch[1]) {
            await supabaseAdmin.storage.from("gallery").remove([pathMatch[1]]);
          }
        } catch (err) {
          console.error("Error deleting image from storage:", err);
        }
      }
    }

    // Delete section (CASCADE will delete related images from DB)
    const { error } = await supabaseAdmin
      .from("gallery_sections")
      .delete()
      .eq("id", sectionId);

    if (error) {
      console.error("Supabase error:", error);
      return NextResponse.json(
        { error: "Failed to delete section: " + error.message },
        { status: 500 },
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error deleting gallery section:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}
