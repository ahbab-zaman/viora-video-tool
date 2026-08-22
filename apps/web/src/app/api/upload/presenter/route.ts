import { NextRequest, NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";

const CLOUDINARY_CLOUD_NAME = process.env.CLOUDINARY_CLOUD_NAME;
const CLOUDINARY_API_KEY = process.env.CLOUDINARY_API_KEY;
const CLOUDINARY_API_SECRET = process.env.CLOUDINARY_API_SECRET;

async function uploadToCloudinary(
  buffer: Buffer,
  folder: string
): Promise<{ url: string; publicId: string }> {
  const timestamp = Math.round(Date.now() / 1000);
  const folderParam = `folder=${folder}&timestamp=${timestamp}`;
  
  const crypto = await import("crypto");
  const signature = crypto
    .createHash("sha1")
    .update(folderParam + CLOUDINARY_API_SECRET)
    .digest("hex");

  const formData = new FormData();
  formData.append("file", new Blob([new Uint8Array(buffer)], { type: "image/webp" }), "presenter.webp");
  formData.append("api_key", CLOUDINARY_API_KEY!);
  formData.append("timestamp", timestamp.toString());
  formData.append("folder", folder);
  formData.append("signature", signature);

  const response = await fetch(
    `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/image/upload`,
    {
      method: "POST",
      body: formData,
    }
  );

  if (!response.ok) {
    throw new Error("Cloudinary upload failed");
  }

  const data = await response.json();
  return { url: data.secure_url, publicId: data.public_id };
}

export async function POST(req: NextRequest) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json(
        { success: false, error: "Unauthorized" },
        { status: 401 }
      );
    }

    const formData = await req.formData();
    const file = formData.get("file") as File;

    if (!file) {
      return NextResponse.json(
        { success: false, error: "No file provided" },
        { status: 400 }
      );
    }

    const allowedTypes = ["image/jpeg", "image/png", "image/webp"];
    if (!allowedTypes.includes(file.type)) {
      return NextResponse.json(
        { success: false, error: "Invalid file type" },
        { status: 400 }
      );
    }

    const maxSize = 10 * 1024 * 1024;
    if (file.size > maxSize) {
      return NextResponse.json(
        { success: false, error: "File too large" },
        { status: 400 }
      );
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    const sharp = (await import("sharp")).default;
    
    const metadata = await sharp(buffer).metadata();
    if (!metadata.width || !metadata.height) {
      return NextResponse.json(
        { success: false, error: "Could not read image dimensions" },
        { status: 400 }
      );
    }

    if (metadata.width < 400 || metadata.height < 400) {
      return NextResponse.json(
        { success: false, error: "Image must be at least 400x400 pixels" },
        { status: 400 }
      );
    }

    const optimizedBuffer = await sharp(buffer)
      .resize(800, 800, {
        fit: "cover",
        position: "centre",
      })
      .webp({ quality: 90 })
      .toBuffer();

    const { url, publicId } = await uploadToCloudinary(
      optimizedBuffer,
      "viora/presenters"
    );

    return NextResponse.json({
      success: true,
      data: { url, publicId },
    });
  } catch (error) {
    console.error("[api/upload/presenter]", error);
    return NextResponse.json(
      { success: false, error: "Upload failed" },
      { status: 500 }
    );
  }
}
