import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { eq, desc } from "drizzle-orm";
import { db } from "@/db";
import { orders, orderItems, cartItems } from "@/db/schema";
import { getBikeById } from "@/data/bikes";

function generateUpsTrackingNumber() {
  const chars = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  let result = "1Z";
  for (let i = 0; i < 16; i++) {
    result += chars[Math.floor(Math.random() * chars.length)];
  }
  return result;
}

export async function GET(){
    const { userId } = await auth();
    if(!userId){
        return NextResponse.json({ error: "Unauthorized"}, { status: 401});
    }

    const userOrders = await db
        .select()
        .from(orders)
        .where(eq(orders.userId, userId))
        .orderBy(desc(orders.createdAt));

    return NextResponse.json({orders: userOrders});
}


export async function POST() {
  const { userId } = await auth();
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const items = await db
    .select()
    .from(cartItems)
    .where(eq(cartItems.userId, userId));

  if (items.length === 0) {
    return NextResponse.json({ error: "Cart is empty" }, { status: 400 });
  }

  const validItems = items
    .map((item) => {
      const bike = getBikeById(item.bikeId);

      if (!bike || item.amount <= 0) {
        return null;
      }

      return {
        bikeId: bike.id,
        bikeName: bike.name,
        price: bike.price,
        amount: Math.floor(item.amount),
      };
    })
    .filter((x): x is NonNullable<typeof x> => x !== null);

  if (validItems.length === 0) {
    return NextResponse.json({ error: "No valid items" }, { status: 400 });
  }

  const total = validItems.reduce(
    (sum, item) => sum + item.price * item.amount,
    0
  );

  const trackingNumber = generateUpsTrackingNumber();

  const [newOrder] = await db
    .insert(orders)
    .values({
      userId,
      total,
      trackingNumber,
      status: "CONFIRMED",
    })
    .returning();

  await db.insert(orderItems).values(
    validItems.map((item) => ({
      orderId: newOrder.id,
      ...item,
    }))
  );

  await db.delete(cartItems).where(eq(cartItems.userId, userId));

  return NextResponse.json({ order: newOrder }, { status: 201 });
}