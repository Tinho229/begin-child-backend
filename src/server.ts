
import "dotenv/config";
import app from "./app.js";

const PORT = Number(process.env.PORT) || 3000;

app.listen(PORT, "0.0.0.0", () => {
  console.log("--------------------------------");
  console.log("       BEGINCHILD API");
  console.log("--------------------------------");
  console.log(`Serveur : http://localhost:${PORT}`);
  console.log(`Environnement : ${process.env.NODE_ENV ?? "development"}`);
  console.log("--------------------------------");
});
