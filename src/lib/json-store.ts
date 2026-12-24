import { promises as fs } from "fs";
import path from "path";
import { get, put } from "@vercel/blob";

/**
 * JSON 列表存储：
 * - 线上（Vercel 设置了 BLOB_READ_WRITE_TOKEN）：存私有 Blob，含个人信息不公开
 * - 本地开发（无 token）：沿用 data/*.json 文件
 */
function useBlob() {
  return Boolean(process.env.BLOB_READ_WRITE_TOKEN?.trim());
}

export async function readJsonList<T>(
  blobPath: string,
  localFile: string,
): Promise<T[]> {
  if (useBlob()) {
    try {
      const result = await get(blobPath, {
        access: "private",
        useCache: false,
      });
      if (!result || result.statusCode !== 200 || !result.stream) return [];
      const text = await new Response(result.stream).text();
      const data = JSON.parse(text) as T[];
      return Array.isArray(data) ? data : [];
    } catch {
      return [];
    }
  }

  try {
    const raw = await fs.readFile(path.join(process.cwd(), localFile), "utf8");
    const data = JSON.parse(raw) as T[];
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

export async function writeJsonList<T>(
  blobPath: string,
  localFile: string,
  list: T[],
): Promise<void> {
  const body = JSON.stringify(list, null, 2);

  if (useBlob()) {
    await put(blobPath, body, {
      access: "private",
      contentType: "application/json",
      addRandomSuffix: false,
      allowOverwrite: true,
      cacheControlMaxAge: 0,
    });
    return;
  }

  const file = path.join(process.cwd(), localFile);
  await fs.mkdir(path.dirname(file), { recursive: true });
  await fs.writeFile(file, body, "utf8");
}
