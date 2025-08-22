import { Router } from "oak";
import articles from "./articles.routes.ts";

const router = new Router();
router.use(articles.routes(), articles.allowedMethods());

export default router;
