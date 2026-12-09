export interface GetRequestConfig {
    url: string;
    headers?: Record<string, string>;
    responseType?: 'json' | 'stream' | 'arraybuffer' | 'text';
}