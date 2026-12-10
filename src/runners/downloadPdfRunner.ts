import { downloadPdfs } from "../services/PdfDownloader.ts";


const stateCode = "S22";
const year = "2027";
// const districtCode = "194";
let startingDistrictCode = 11;
const endingDistrictCode = 26;
const partNumberInitiation = 1;
const delayTime = 1000; // Delay in milliseconds (1 second)
const attemptsForIssues = 10;





for(let i = startingDistrictCode; i <= endingDistrictCode; i++) {
    let districtCode = i.toString(); 
    //concurrent execution of downloadPdfs for district codes
    downloadPdfs(stateCode, year, districtCode, partNumberInitiation, delayTime, attemptsForIssues);
}




