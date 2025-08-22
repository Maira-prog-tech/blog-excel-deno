import { Router, Context } from "https://deno.land/x/oak@v12.6.1/mod.ts";
import { getArticles, postArticle, putArticle, deleteArticleById } from "../controllers/articles_controller.ts";

const router = new Router();

// опционально: корневой пинг, чтобы видно было, что роутер жив
router.get("/", (ctx: Context) => {
  ctx.response.body = {
    ok: true,
    endpoints: [
      "GET    /articles",
      "POST   /articles",
      "PUT    /articles/:id",
      "DELETE /articles/:id",
    ],
  };
});

// CRUD роуты для статей
router.get("/articles", getArticles);
router.post("/articles", postArticle);
router.put("/articles/:id", putArticle);
router.delete("/articles/:id", deleteArticleById);

export default router;

