import express from "express";
import cors from "cors";
import morgan from "morgan";

// === Import all routes ===
import authRoutes from "./routes/auth.routes";
import paymentRoutes from "./routes/payment.routes";
import projectRoutes from "./routes/project.routes";
import adminRoutes from "./routes/admin.routes";
import userRoutes from "./routes/user.routes";
import architectRoutes from "./routes/architect.routes";
import consultationRoutes from "./routes/consultation.routes";
import messageRoutes from "./routes/message.routes";
import notificationRoutes from "./routes/notification.routes";

const app = express();

// === Middleware ===
app.use(cors());
app.use(morgan("dev"));
app.use(express.json());

// === API Routes ===
app.use("/api/auth", authRoutes);
app.use("/api/payments", paymentRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/users", userRoutes);
app.use("/api/architects", architectRoutes);
app.use("/api/consultations", consultationRoutes);
app.use("/api/messages", messageRoutes);
app.use("/api/notifications", notificationRoutes);

// === Route Logger Function (for debugging) ===
export function logRegisteredRoutes(app: any) {
  setTimeout(() => {
    if (!app._router || !app._router.stack) {
      console.log("⚠️  No router stack found — routes may not have been mounted yet.");
      return;
    }

    console.log("\n✅ Registered routes:");
    const printRoutes = (stack: any, prefix = "") => {
      stack.forEach((layer: any) => {
        if (layer.route && layer.route.path) {
          console.log("   ", prefix + layer.route.path);
        } else if (layer.name === "router" && layer.handle.stack) {
          const pathPart =
            layer.regexp?.source
              ?.replace("\\/?(?=\\/|$)", "")
              .replace("^\\/", "/")
              .replace("\\/?$", "")
              .replace("?=\\/|$", "") || "";
          printRoutes(layer.handle.stack, prefix + pathPart);
        }
      });
    };
    printRoutes(app._router.stack);
    console.log("============================================\n");
  }, 500);
}

export default app;
