// @deno-types="https://esm.sh/xlsx@0.18.5/types/index.d.ts"
import * as XLSX from "https://esm.sh/xlsx@0.18.5";
import { join } from "https://deno.land/std@0.224.0/path/mod.ts";
import { ensureDir } from "https://deno.land/std@0.224.0/fs/mod.ts";
import type { Article } from "../models/article.ts";

const DATA_DIR = "data";
const DEFAULT_FILE = "articles.xlsx";
const FILE_PATH = Deno.env.get("XLSX_PATH") ?? join(DATA_DIR, DEFAULT_FILE);

const SHEET_NAME = "articles";
const HEADERS = ["id", "title", "content"];

async function fileExists(path: string): Promise<boolean> {
  try {
    await Deno.stat(path);
    return true;
  } catch {
    return false;
  }
}

async function writeWorkbook(wb: XLSX.WorkBook) {
  const array = XLSX.write(wb, { bookType: "xlsx", type: "array" }) as ArrayBuffer;
  await Deno.writeFile(FILE_PATH, new Uint8Array(array));
}

async function ensureWorkbook(): Promise<XLSX.WorkBook> {
  await ensureDir(DATA_DIR);
  if (!(await fileExists(FILE_PATH))) {
    const wb = XLSX.utils.book_new();
    const ws = XLSX.utils.aoa_to_sheet([HEADERS]);
    XLSX.utils.book_append_sheet(wb, ws, SHEET_NAME);
    await writeWorkbook(wb);
    return wb;
  }
  const bytes = await Deno.readFile(FILE_PATH);
  return XLSX.read(bytes, { type: "array" });
}

function ensureSheet(wb: XLSX.WorkBook): XLSX.WorkSheet {
  let ws = wb.Sheets[SHEET_NAME];
  if (!ws) {
    ws = XLSX.utils.aoa_to_sheet([HEADERS]);
    XLSX.utils.book_append_sheet(wb, ws, SHEET_NAME);
  }
  return ws;
}

export async function readAllArticles(): Promise<Article[]> {
  const wb = await ensureWorkbook();
  const ws = ensureSheet(wb);
  const rows = XLSX.utils.sheet_to_json<Record<string, unknown>>(ws, { defval: "" });
  return rows
    .map((r) => ({
      id: Number(r.id),
      title: String(r.title ?? ""),
      content: String(r.content ?? ""),
    }))
    .filter((a) => !Number.isNaN(a.id));
}

export async function writeAllArticles(list: Article[]): Promise<void> {
  const rows = [
    HEADERS,
    ...list
      .map((a) => [Number(a.id), a.title ?? "", a.content ?? ""])
      .sort((a, b) => Number(a[0]) - Number(b[0])),
  ];
  const wb = XLSX.utils.book_new();
  const ws = XLSX.utils.aoa_to_sheet(rows);
  XLSX.utils.book_append_sheet(wb, ws, SHEET_NAME);
  await writeWorkbook(wb);
}

export function nextId(list: Article[]): number {
  return list.length ? Math.max(...list.map((a) => a.id)) + 1 : 1;
}

export function getFilePath(): string {
  return FILE_PATH;
}
