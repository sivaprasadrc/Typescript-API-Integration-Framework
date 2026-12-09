import { getRequest } from "../http/GetClient.ts";
import { join } from "node:path";
import { pipeline } from "node:stream/promises";
import { createWriteStream } from "node:fs";
import { mkdir, access } from "node:fs/promises";
import { delay } from "../utils/delay.ts";
import { fileFormat, isValidPdf } from "../utils/fileUtils.ts";
import { buildPdfUrl } from "../requests/PdfRequest.ts";



export async function downloadPdfs(
  stateCode: string,
  year: string,
  districtCode: string,
  partNumberInitiation: number,
  delayTime: number,
) {
  let partNo = partNumberInitiation;
  const downloadFolder =
    "RawData/ECdetails/" + year + "/" + stateCode + "/" + districtCode;
  await mkdir(downloadFolder, { recursive: true });

  let continueLoop = true;

  while (continueLoop) {
    const url = buildPdfUrl(year, stateCode, districtCode, partNo);
    const fileName = fileFormat(stateCode, year, districtCode, partNo);
    const filePath = join(downloadFolder, fileName);
    let fileValidation = false;
    try{
    await access(filePath);
    fileValidation = await isValidPdf(filePath);
    console.log(
      `Part ${partNo}: File Validation - ${fileValidation ? 'Valid' : 'Invalid'}`
    );
    }catch{
      fileValidation = false;
    }
    

    if (fileValidation) {
      console.log(`Part ${partNo}: Already exists. Skipping download.`);
      partNo++;
      continue;
    } else {
      try {
        const response = await getRequest({ url, responseType: "stream" });

        await pipeline(response.data, createWriteStream(filePath));
        console.log(`Part ${partNo}: Downloaded successfully`);

        console.log(`Part ${partNo}: ${response.status}`);
        await delay(delayTime);
        partNo++;
      } catch (error: any) {
            error.response?.data?.resume?.();
        if (error.response?.status === 404) {
          console.log(`Part ${partNo} not found. Stopping the loop.`);
          continueLoop = false;
          break;
        } else {
          console.error(`Error fetching part ${partNo}:`, error);
          continueLoop = false;
        }
      }
    }
  }
}