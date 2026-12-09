import { downloadPdfs } from "../services/PdfDownloader.ts";


const stateCode = "S22";
const year = "2027";
const districtCode = "188";
const partNumberInitiation = 273;
const delayTime = 1000; // Delay in milliseconds (1 second)

downloadPdfs(stateCode, year, districtCode, partNumberInitiation, delayTime);






