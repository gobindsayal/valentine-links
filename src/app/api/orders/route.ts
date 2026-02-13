import { NextResponse } from "next/server";
import { getRazorpay } from "@/lib/razorpay";

export async function POST() {
  try {
    const order = await getRazorpay().orders.create({
      amount: 14900,
      currency: "INR",
      receipt: `val_${Date.now()}`,
    });

    return NextResponse.json({ orderId: order.id });
  } catch (error) {
    console.error("Order creation failed:", error);
    return NextResponse.json(
      { error: "Failed to create order" },
      { status: 500 }
    );
  }
}
