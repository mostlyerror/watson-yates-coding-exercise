import { tasks } from "../schema";
import { db } from "../db";
import { asc } from "drizzle-orm";

export async function getTasks() {
  return await db.select().from(tasks).orderBy(asc(tasks.id));
}
