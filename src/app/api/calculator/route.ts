import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { orders,personalCalculators } from "@/db/schema";

export async function GET() {
    const { userId } = await auth();
    if(!userId){
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const [data] = await db
        .select()
        .from(personalCalculators)
        .where(eq(personalCalculators.userId, userId));

    return NextResponse.json({ calculator: data ?? null });
}

export async function PUT(req: Response) {
    const { userId } = await auth();

    if(!userId){
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const [existingOrder] = await db
        .select({ id: orders.id })
        .from(orders)
        .where(eq(orders.userId, userId))
        .limit(1);

    if (!existingOrder) {
        return NextResponse.json(
        { error: "Please purchase a bike first" },
        { status: 403 }
        );
    }

    const body = await req.json();

    const { dailyDistance, ridingDays, vehicle, timeframe } = body;
    const input = { dailyDistance, ridingDays, vehicle, timeframe };

    const payload = {
        userId,
        ...input,
        updatedAt: new Date(),
    }

    const [saved] = await db
        .insert(personalCalculators)
        .values(payload)
        .onConflictDoUpdate({
            target: personalCalculators.userId,
            set: {
                ...input,
                updatedAt: new Date(),
            },
        })
        .returning();
    
    return NextResponse.json({ calculator: saved });
}

