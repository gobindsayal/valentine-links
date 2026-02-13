import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { nanoid } from "nanoid";
import { getSupabase } from "@/lib/supabase";
import { escapeHtml, validateSongUrl } from "@/lib/sanitize";
import { themeKeys } from "@/lib/themes";

interface ConfirmBody {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
  recipient: string;
  sender: string;
  message: string;
  song_url?: string;
  theme: string;
}

export async function POST(req: NextRequest) {
  try {
    const body: ConfirmBody = await req.json();

    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      recipient,
      sender,
      message,
      song_url,
      theme,
    } = body;

    // Verify required fields
    if (
      !razorpay_order_id ||
      !razorpay_payment_id ||
      !razorpay_signature ||
      !recipient ||
      !sender ||
      !message ||
      !theme
    ) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    // Verify Razorpay HMAC SHA256 signature
    const expectedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET!)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest("hex");

    if (expectedSignature !== razorpay_signature) {
      return NextResponse.json(
        { error: "Invalid payment signature" },
        { status: 400 }
      );
    }

    // Validate theme
    if (!themeKeys.includes(theme)) {
      return NextResponse.json({ error: "Invalid theme" }, { status: 400 });
    }

    // Validate text lengths
    if (recipient.length > 100 || sender.length > 100) {
      return NextResponse.json(
        { error: "Names must be 100 characters or less" },
        { status: 400 }
      );
    }
    if (message.length > 2000) {
      return NextResponse.json(
        { error: "Message must be 2000 characters or less" },
        { status: 400 }
      );
    }

    // Validate song URL
    if (song_url && !validateSongUrl(song_url)) {
      return NextResponse.json(
        { error: "Only Spotify and YouTube URLs are allowed" },
        { status: 400 }
      );
    }

    // Sanitize text fields
    const sanitizedRecipient = escapeHtml(recipient.trim());
    const sanitizedSender = escapeHtml(sender.trim());
    const sanitizedMessage = escapeHtml(message.trim());

    const slug = nanoid(10);

    const { error: dbError } = await getSupabase().from("valentines").insert({
      slug,
      recipient: sanitizedRecipient,
      sender: sanitizedSender,
      message: sanitizedMessage,
      song_url: song_url?.trim() || null,
      theme,
      razorpay_order_id,
      razorpay_payment_id,
      amount_paise: 14900,
    });

    if (dbError) {
      console.error("Database insert failed:", dbError);
      return NextResponse.json(
        { error: "Failed to save valentine" },
        { status: 500 }
      );
    }

    return NextResponse.json({ slug });
  } catch (error) {
    console.error("Confirm failed:", error);
    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 }
    );
  }
}
