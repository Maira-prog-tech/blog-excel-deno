import app from "./app.ts";
import { getFilePath } from "./utils/excel.ts";

const PORT = Number(Deno.env.get("PORT") ?? 8000);

app.addEventListener("listen", () => {
  console.log(`🚀 Server on http://localhost:${PORT}`);
  console.log(`🗂  Excel storage: ${getFilePath()}`);
});

await app.listen({ port: PORT });
