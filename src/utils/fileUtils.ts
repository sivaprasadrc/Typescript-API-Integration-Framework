import { stat, open } from "node:fs/promises";


export function fileFormat(
  stateCode: string,
  year: string,
  districtCode: string,
  partNumber: number,
): string {
  return `${year}-${stateCode}-${districtCode}-${partNumber}.pdf`;
}


export async function isValidPdf(filePath: string): Promise<boolean> {
  try {
    const fileStats = await stat(filePath);

    if (fileStats.size === 0) {
      return false;
    }

    const file = await open(filePath, "r");

    try {
      const buffer = Buffer.alloc(5);
      const { bytesRead } = await file.read(buffer, 0, 5, 0);

      return bytesRead === 5 && buffer.toString() === "%PDF-";
    } finally {
      await file.close();
    }
  } catch {
    return false;
  }
}