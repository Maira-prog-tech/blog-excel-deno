import type { Article } from "../models/article.ts";
import { nextId, readAllArticles, writeAllArticles } from "../utils/excel.ts";

export async function listArticles(): Promise<Article[]> {
  return await readAllArticles();
}

export async function createArticle(
  data: Pick<Article, "title" | "content">,
): Promise<Article> {
  const all = await readAllArticles();
  const article: Article = {
    id: nextId(all),
    title: data.title,
    content: data.content,
  };
  all.push(article);
  await writeAllArticles(all);
  return article;
}

export async function updateArticle(
  id: number,
  data: Partial<Pick<Article, "title" | "content">>,
): Promise<Article | null> {
  const all = await readAllArticles();
  const idx = all.findIndex((a) => a.id === id);
  if (idx === -1) return null;

  const updated: Article = {
    ...all[idx],
    ...(data.title !== undefined ? { title: data.title } : {}),
    ...(data.content !== undefined ? { content: data.content } : {}),
  };
  all[idx] = updated;
  await writeAllArticles(all);
  return updated;
}

export async function deleteArticle(id: number): Promise<boolean> {
  const all = await readAllArticles();
  const next = all.filter((a) => a.id !== id);
  if (next.length === all.length) return false;
  await writeAllArticles(next);
  return true;
}
