import { Router } from "https://deno.land/x/oak@v12.6.1/mod.ts";
import articles from "./articles.routes.ts";

const router = new Router();
router.use(articles.routes(), articles.allowedMethods());

export default router;
