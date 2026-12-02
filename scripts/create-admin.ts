import "dotenv/config";
import { createSuperAdmin } from "../src/lib/seed";
async function main() {
  const admin = await createSuperAdmin();
  if (!admin) { console.error("Set SEED_ADMIN_EMAIL and SEED_ADMIN_PASSWORD env vars first."); process.exit(1); }
  console.log(`Super admin ready: ${admin.email}`);
  process.exit(0);
}
main().catch((e) => { console.error(e); process.exit(1); });
