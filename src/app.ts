import { Application, Context, Next } from "https://deno.land/x/oak@v12.6.1/mod.ts";
import router from "./routes/index.ts";

const app = new Application();

// CORS для продакшена и разработки
app.use(async (ctx: Context, next: Next) => {
  const origin = ctx.request.headers.get("origin");
  const allowedOrigins = [
    "http://localhost:3001",
    "http://localhost:3000", 
    "https://amazing-blog-123456.netlify.app",
    "https://blog-excel-deno.netlify.app"
  ];
  
  if (origin && allowedOrigins.includes(origin)) {
    ctx.response.headers.set("Access-Control-Allow-Origin", origin);
  } else {
    ctx.response.headers.set("Access-Control-Allow-Origin", "*");
  }
  
  ctx.response.headers.set("Access-Control-Allow-Headers", "Content-Type, Authorization");
  ctx.response.headers.set("Access-Control-Allow-Methods", "GET,POST,PUT,DELETE,OPTIONS");
  ctx.response.headers.set("Access-Control-Allow-Credentials", "true");
  
  if (ctx.request.method === "OPTIONS") { 
    ctx.response.status = 204; 
    return; 
  }
  await next();
});

// health
app.use((ctx: Context, next: Next) => {
  if (ctx.request.url.pathname === "/health") { ctx.response.body = { ok: true }; return; }
  return next();
});

// подключаем роуты
app.use(router.routes());
app.use(router.allowedMethods());

export default app;
