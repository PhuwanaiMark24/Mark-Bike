export async function fetchCartItems() {
    const res = await fetch("/api/cart");
    if(!res.ok){
        return [];
    }

    const data = await res.json();
    return data.items as { id: number; bikeId: string; amount: number }[];
}

export async function upsertCartItem(bikeId: string, amount: number){
    await fetch("/api/cart", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ bikeId, amount }),
        }
    )
}

export async function removeCartItem(bikeId?: string) {
  await fetch("/api/cart", {
    method: "DELETE",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(bikeId ? { bikeId } : {}),
  });
}
