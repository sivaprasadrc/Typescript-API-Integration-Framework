# TypeScript API Integration Framework
A reusable TypeScript-based API integration framework for automated data acquisition, API communication, and document retrieval using Axios.

## Project Overview:
This project aims to provide a modular and reusable framework for interacting with different APIs, retrieving data and processing API responses.
The initial implementation focuses on downloading PDF documents through HTTP GET requests, with an architecture designed to support additional API methods, request configurations and response types.

## Current Features:
HTTP GET requests using Axios.
Modular request and service architecture.
Dynamic URL construction.
Streaming PDF dowloads.
Automatic directory creation.
PDF file validation using file signatures.
Existing-file detection to avoid unnecessary downloads.
HTTP error handling, including 404 responses.
Configurable request delys.

## Technology Stack:
Node.js
TypeScript
Axios
JavaScript/TypeScript Streams
Node.js File System APIs

## Project Structure

```text
src/
├── config/
│   └── GetRequestConfig.ts
├── http/
│   └── GetClient.ts
├── requests/
│   └── PdfRequest.ts
├── Runners/
│   └── downloadPdfRunner.ts
├── services/
│   └── PdfDownloader.ts
└── utils/
    ├── delay.ts
    └── fileUtils.ts
```

