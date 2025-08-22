import { Context, RouterContext } from "https://deno.land/x/oak@v12.6.1/mod.ts";
import { createArticle, deleteArticle, listArticles, updateArticle } from "../services/articles_service.ts";

export async function postArticle(ctx: RouterContext<"/articles">) {
  const body = ctx.request.body({ type: "json" });
  const { title, content } = await body.value;
  if (typeof title !== "string" || !title.trim()) {
    ctx.response.status = 400;
    ctx.response.body = { message: "title is required (string)" };
    return;
  }
  if (typeof content !== "string") {
    ctx.response.status = 400;
    ctx.response.body = { message: "content is required (string)" };
    return;
  }
  const saved = await createArticle({ title: title.trim(), content });
  ctx.response.status = 201;
  ctx.response.body = saved;
}

export async function getArticles(ctx: RouterContext<"/articles">) {
  ctx.response.body = await listArticles();
}

export async function putArticle(ctx: RouterContext<"/articles/:id">) {
  const id = Number(ctx.params.id);
  if (Number.isNaN(id)) {
    ctx.response.status = 400;
    ctx.response.body = { message: "id must be a number" };
    return;
  }
  const body = ctx.request.body({ type: "json" });
  const { title, content } = await body.value;
  if (title !== undefined && typeof title !== "string") {
    ctx.response.status = 400;
    ctx.response.body = { message: "title must be a string" };
    return;
  }
  if (content !== undefined && typeof content !== "string") {
    ctx.response.status = 400;
    ctx.response.body = { message: "content must be a string" };
    return;
  }
  const updated = await updateArticle(id, { title, content });
  if (!updated) {
    ctx.response.status = 404;
    ctx.response.body = { message: "Article not found" };
    return;
  }
  ctx.response.body = updated;
}

export async function deleteArticleById(ctx: RouterContext<"/articles/:id">) {
  const id = Number(ctx.params.id);
  if (Number.isNaN(id)) {
    ctx.response.status = 400;
    ctx.response.body = { message: "id must be a number" };
    return;
  }
  const ok = await deleteArticle(id);
  if (!ok) {
    ctx.response.status = 404;
    ctx.response.body = { message: "Article not found" };
    return;
  }
  ctx.response.body = { message: "Deleted successfully" };
}
