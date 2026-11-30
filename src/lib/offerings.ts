import "server-only";
import { db } from "@/lib/firebase";
import { doc, getDoc } from "firebase/firestore";
import { resolveOfferingPriceCents, type OfferingPriceFields } from "@/utils/pricing";

export async function getOfferingPricesCents(ids: readonly string[]): Promise<Record<string, number | null>> {
  const entries = await Promise.all(
    ids.map(async (id): Promise<[string, number | null]> => {
      try {
        const snap = await getDoc(doc(db, "offerings", id));
        if (!snap.exists()) return [id, null];
        const cents = resolveOfferingPriceCents(snap.data() as OfferingPriceFields);
        return [id, cents > 0 ? cents : null];
      } catch {
        return [id, null];
      }
    }),
  );
  return Object.fromEntries(entries);
}
