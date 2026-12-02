import "dotenv/config";
import { seedCatalog, createSuperAdmin } from "../src/lib/seed";
async function main() {
  const r = await seedCatalog();
  console.log("Seeded:", r);
  const admin = await createSuperAdmin();
  console.log(admin ? `Super admin ready: ${admin.email}` : "No super admin created (set SEED_ADMIN_EMAIL + SEED_ADMIN_PASSWORD to create one).");
  process.exit(0);
}
main().catch((e) => { console.error(e); process.exit(1); });
