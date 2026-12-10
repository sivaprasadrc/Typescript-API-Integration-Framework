import { getRequest } from "../http/GetClient.ts";
import { join } from "node:path";
import { pipeline } from "node:stream/promises";
import { createWriteStream } from "node:fs";
import { mkdir, access, rename} from "node:fs/promises";
import { delay } from "../utils/time.ts";
import { fileFormat, isValidPdf } from "../utils/fileUtils.ts";
import { buildPdfUrl } from "../requests/PdfRequest.ts";
import { logDownload } from "../utils/DownloadLogger.ts";




export async function downloadPdfs(
  stateCode: string,
  year: string,
  districtCode: string,
  partNumberInitiation: number,
  delayTime: number,
  attemptsForIssues: number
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
    const tempFilePath = `${filePath}.part`;
    let fileValidation = false;
    const maxRetries = attemptsForIssues;
    let attemptNumber = 1;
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
      while (attemptNumber <= maxRetries){
        try {
        const response = await getRequest({ url, responseType: "stream" });

        await pipeline(response.data, createWriteStream(tempFilePath));
        await rename(tempFilePath, filePath);
        //logs required for debugging and tracking the download process
        console.log(`Part ${partNo}: Downloaded successfully`);
        console.log(`Part ${partNo}: ${response.status}`);
        await logDownload(stateCode, districtCode, partNo, attemptNumber, "Download", response.status.toString(), "PDF downloaded successfully");
        await delay(delayTime);
        partNo++;
        break; // Exit the retry loop if download is successful
      } catch (error: any) {
         error.response?.data?.resume?.();
        if (error.response?.status === 404) {
          console.log(`Part ${partNo} not found. Stopping the loop.`);
          continueLoop = false;
          break; // Exit the retry loop if 404 is encountered
        } 
        
        console.error(
            //logs required for debugging and tracking the download process
            `Part ${partNo}: Attempt ${attemptNumber}/${maxRetries} failed:`,
            error.code || error.message
            
        );
        await logDownload(stateCode, districtCode, partNo, attemptNumber, "Download", "Failed", error.code || error.message);

        attemptNumber++;

        if (attemptNumber <= maxRetries) {
            await delay(delayTime);
        } else {
            //logs required for debugging and tracking the download process
            console.error(`Part ${partNo}: Maximum attempts reached. Stopping.`);
            console.error(`Error fetching part ${partNo}:`, error);
            continueLoop = false;
        }
        

      }

      }
      
    }
  }
}