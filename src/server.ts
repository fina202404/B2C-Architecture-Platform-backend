import app from "./app";
import { connectDB } from "./config/db.config";
import ENV from "./config/env.config";

// ✅ Safe delayed logger function
function logRegisteredRoutes(app: any) {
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
  }, 2000); // wait 2s after startup to ensure routes are mounted
}

const startServer = async () => {
  try {
    await connectDB();

    // Add a test route to confirm express is alive
    app.get("/ping", (req, res) => res.send("pong 🟢"));

    const server = app.listen(ENV.PORT, () => {
      console.log(`🚀 Server running on http://localhost:${ENV.PORT}`);
      logRegisteredRoutes(app); // ✅ guaranteed delay
    });

    process.on("SIGINT", () => {
      console.log("\n🛑 Shutting down server...");
      server.close(() => {
        console.log("✅ Server closed successfully.");
        process.exit(0);
      });
    });
  } catch (error) {
    console.error("❌ Failed to start server:", error);
    process.exit(1);
  }
};

startServer();
