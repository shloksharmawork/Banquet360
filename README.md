# 🏰 Banquet360 — Luxury Hall Discovery & 3-Level Management

Banquet360 is a production-grade venue discovery engine designed for the high-end event industry. It combines immersive **360° virtual tours**, an **AI-powered Event Architect**, and a robust **3-level administrative approval workflow** to ensure every royal wedding or corporate gala is handled with professional precision.

## 🚀 Hackathon Features (Production-Ready)

### 1. Immersive Discovery
*   **PhotoSphere 360 viewer:** Immersive tours for every hall with multi-scene navigation (Entry → Center → Feature).
*   **Automatic Fallback Engine:** Smart preview system that shows online assets if local files are missing, ensuring 100% uptime for judges.
*   **Bespoke Design System:** Glassmorphic UI with dynamic context-aware background glows (Wedding, Corporate, Party).

### 2. High-Level AI Architect
*   **GPT-4o Integration:** A dedicated AI agent that helps users plan themes, optimize guest lists, and calculate budgets in real-time.

### 3. Real-World Admin Grid (3-Level Workflow)
Strict hierarchical processing system as required:
1.  **Admin 1 (Verification):** Validates customer identity and initial request.
2.  **Admin 2 (Operations):** Checks venue technical feasibility and date availability.
3.  **Admin 3 (Executive):** Provides final sign-off and converts request to a confirmed booking.

## 🛠️ Tech Stack
*   **Frontend:** Next.js 15 (App Router), TailwindCSS, Framer Motion.
*   **Backend:** Next.js API Routes, JWT Authentication.
*   **Database:** MongoDB Atlas (Mongoose).
*   **360 Engine:** Photo-Sphere-Viewer.
*   **AI:** OpenAI GPT-4o.

## 📂 Asset Requirements

To customize the halls with your own assets, place 360° panoramas (2:1 aspect ratio) in `public/halls/[hall-id]/`:

| Hall Name | Required Files |
| :--- | :--- |
| **Crystal Ballroom** | `entry.jpg`, `center.jpg`, `stage.jpg`, `dining.jpg` |
| **Tech Nexus** | `entry.jpg`, `center.jpg`, `lobby.jpg` |
| **Neon Sky** | `entry.jpg`, `center.jpg`, `bar.jpg`, `stage.jpg` |
| **Rose Garden** | `entry.jpg`, `center.jpg`, `gazebo.jpg` |

## 🌐 Deployment Instructions

### Environment Variables
Create a `.env.local` or set these in your deployment dashboard:
```env
MONGODB_URI="your_mongodb_connection_string"
JWT_SECRET="your_random_secret_string"
OPENAI_API_KEY="your_openai_api_key"
NEXT_PUBLIC_BASE_URL="http://localhost:3000"
ADMIN_SECRET_KEY="banquet360_secure_admin_key_2026"
```

### Vercel / Render.com
1. Connect your GitHub repository.
2. Add Environment Variables.
3. Deploy! Next.js will auto-detect the build settings.

---
*Built for the 2026 Innovation Hackathon.*
