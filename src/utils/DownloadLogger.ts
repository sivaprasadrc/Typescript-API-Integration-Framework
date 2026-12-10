import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname } from "node:path";
import {presentTime} from "../utils/time.ts";


const logFilePath = "ReportLogger/data-acquition-report.csv";
const csvHeader = "Time,stateCode,districtCode,PartNumber,Attempt,Event,Status,Details";
export async function logDownload(
     stateCode: string,
    districtCode: string,       
     partNumber: number,
    attemptNumber: number,
    event: string,
    status: string,
    details: string
) {
    const timestamp = presentTime().replace(/,/g, " ");
    const logEntry = `${timestamp},${stateCode},${districtCode},${partNumber},${attemptNumber},${event},${status},${details}`;
    await mkdir(dirname(logFilePath), { recursive: true });
    let existingContent = "";
    try{
        existingContent = await readFile(logFilePath, "utf-8");
    }catch  {
        existingContent = csvHeader + "\n";
    }
    const lines = existingContent.split("\n");
    lines.splice(1, 0, logEntry);
    await writeFile(logFilePath, lines.join("\n"), "utf-8");
}


