const admins = [
    { name: "Admin One", email: "admin1@banquet360.com", password: "password123", role: "ADMIN1" },
    { name: "Admin Two", email: "admin2@banquet360.com", password: "password123", role: "ADMIN2" },
    { name: "Admin Three", email: "admin3@banquet360.com", password: "password123", role: "ADMIN3" }
];

async function seed() {
    console.log("🌱 Seeding Admin Accounts...");
    const baseUrl = "http://localhost:3000";

    for (const admin of admins) {
        try {
            // 1. Register
            console.log(`\nCreating ${admin.role}...`);
            const regRes = await fetch(`${baseUrl}/api/auth/register`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(admin)
            });
            const regData = await regRes.json();

            if (regRes.status === 201) {
                console.log(`✅ Created: ${admin.email}`);
            } else if (regRes.status === 400 && regData.message === "User already exists") {
                console.log(`ℹ️ Exists: ${admin.email}`);
            } else {
                console.error(`❌ Failed to create: ${regRes.status} - ${regData.message}`);
                continue;
            }

            // 2. Verify Login
            console.log(`Verifying Login for ${admin.role}...`);
            const loginRes = await fetch(`${baseUrl}/api/auth/login`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email: admin.email, password: admin.password })
            });

            if (loginRes.ok) {
                console.log(`✅ Login Verified!`);
            } else {
                console.error(`❌ Login Failed: ${loginRes.status}`);
            }

        } catch (e) {
            console.error(`🔥 Error processing ${admin.role}:`, e.message);
        }
    }
    console.log("\n✨ Seeding Complete.");
}

seed();
