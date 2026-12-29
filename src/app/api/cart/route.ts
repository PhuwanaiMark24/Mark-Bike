import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { and, eq } from "drizzle-orm";
import { db } from "@/db";
import { cartItems } from "@/db/schema";
import { getBikeById } from "@/data/bikes";

export async function GET(){
    const { userId } = await auth();

    if(!userId){
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const items = await db
        .select()
        .from(cartItems)
        .where(eq(cartItems.userId, userId));
    
    return NextResponse.json({items});
}

export async function POST(req: Request) {
    const { userId } = await auth();

    if(!userId){
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { bikeId, amount } = (await req.json()) as {
        bikeId?: string;
        amount?: number;
    }

    const qty = Math.floor(Number(amount));
    const bike = bikeId ? getBikeById(bikeId) : undefined;
    if (!bikeId || !bike || !Number.isInteger(qty) || qty < 1) {
        return NextResponse.json({ error: "Invalid item" }, { status: 400 });
    }


    const [existing] = await db
        .select()
        .from(cartItems)
        .where(and(eq(cartItems.userId, userId), eq(cartItems.bikeId, bikeId)));
    
    if(existing){
        const [updated] = await db
            .update(cartItems)
            .set({ amount: Math.floor(qty) })
            .where(eq(cartItems.id, existing.id))
            .returning();
        return NextResponse.json({item: updated});
    }

    const [created] = await db
        .insert(cartItems)
        .values({
            userId,
            bikeId,
            amount: Math.floor(qty),
        })
        .returning();
    
    return NextResponse.json({ item: created }, { status: 201 });
}

export async function DELETE(req: Request) {
    const { userId } = await auth();

    if(!userId){
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { bikeId } = (await req.json().catch(() => ({}))) as {
        bikeId?: string;
    }

    if(bikeId){
        await db
            .delete(cartItems)
            .where(and(eq(cartItems.userId, userId), eq(cartItems.bikeId, bikeId)));
    }   else {
        await db
            .delete(cartItems)
            .where(eq(cartItems.userId, userId));
    }

    return NextResponse.json({ok: true});
}