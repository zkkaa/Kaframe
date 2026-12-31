/// <reference types="vite/client" />
export const SHARE_URL: string | undefined = import.meta.env.VITE_SHARE_URL?.replace(/\/$/, '')

export async function upload(file: Blob): Promise<string> {
  const res = await fetch(`${SHARE_URL}/upload`, { method: 'POST', headers: { 'Content-Type': file.type }, body: file })
  if (!res.ok) throw new Error(String(res.status))
  return ((await res.json()) as { url: string }).url
}
