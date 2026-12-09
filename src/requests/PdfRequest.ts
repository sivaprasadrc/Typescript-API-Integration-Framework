export function buildPdfUrl(
    year: string,
    stateCode: string,
    districtCode: string,
    partNo: number
): string {
    return `https://voters.eci.gov.in/eroll/${year}/${stateCode.toLowerCase()}/ssr-draftroll/${districtCode}/${year}-EROLLGEN-${stateCode}-${districtCode}-SSR-DraftRoll-Revision1-ENG-${partNo}-WI.pdf`;
}