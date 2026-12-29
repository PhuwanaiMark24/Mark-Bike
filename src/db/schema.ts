import {
  pgTable,
  serial,
  text,
  integer,
  doublePrecision,
  timestamp,
  uniqueIndex,
} from "drizzle-orm/pg-core";


export const orders = pgTable("orders", {
  id: serial("id").primaryKey(),
  userId: text("user_id").notNull(), 
  total: integer("total").notNull(),
  trackingNumber: text("tracking_number").notNull(), 
  status: text("status").notNull().default("CONFIRMED"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});


export const orderItems = pgTable("order_items", {
  id: serial("id").primaryKey(),
  orderId: integer("order_id")
    .notNull()
    .references(() => orders.id, { onDelete: "cascade" }),
  bikeId: text("bike_id").notNull(),
  bikeName: text("bike_name").notNull(),
  price: integer("price").notNull(),
  amount: integer("amount").notNull(),
});


export const cartItems = pgTable(
  "cart_items",
  {
    id: serial("id").primaryKey(),
    userId: text("user_id").notNull(),
    bikeId: text("bike_id").notNull(),
    amount: integer("amount").notNull().default(1),
    updatedAt: timestamp("updated_at").defaultNow().notNull(),
  },
  (table) => [
    uniqueIndex("cart_user_bike_idx").on(table.userId, table.bikeId),
  ]
);


export const personalCalculators = pgTable("personal_calculators", {
  userId: text("user_id").primaryKey(), 
  dailyDistance: doublePrecision("daily_distance").notNull().default(10),
  ridingDays: integer("riding_days").notNull().default(5),
  vehicle: text("vehicle").notNull().default("car"), 
  timeframe: text("timeframe").notNull().default("monthly"),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

