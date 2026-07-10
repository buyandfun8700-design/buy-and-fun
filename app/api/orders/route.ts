import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "../../shop/lib/mongodb";
import Order from "../../shop/lib/models/Order";

function generateOrderId() {
  return (
    "BAF-" +
    Date.now().toString().slice(-8) +
    Math.floor(Math.random() * 1000)
  );
}

export async function GET() {
  try {
    await connectDB();

    const orders = await Order.find().sort({
      createdAt: -1,
    });

    return NextResponse.json(orders);
  } catch (error: any) {
    return NextResponse.json(
      {
        success: false,
        message: error.message,
      },
      {
        status: 500,
      }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    await connectDB();

    const body = await request.json();

    const order = await Order.create({
      orderId: generateOrderId(),

      customer: body.customer,

      products: body.products,

      subtotal: body.subtotal,

      shipping: body.shipping,

      gst: body.gst,

      total: body.total,

      paymentMethod:
        body.paymentMethod || "COD",

      paymentStatus: "Pending",

      orderStatus: "Pending",
    });

    return NextResponse.json(
      {
        success: true,
        order,
      },
      {
        status: 201,
      }
    );
  } catch (error: any) {
    return NextResponse.json(
      {
        success: false,
        message: error.message,
      },
      {
        status: 500,
      }
    );
  }
}