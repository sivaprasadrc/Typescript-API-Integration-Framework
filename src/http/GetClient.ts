import axios from 'axios';
import type { GetRequestConfig } from '../config/GetRequestConfig.ts';

export async function getRequest(config: GetRequestConfig) {
    const response = await axios.get(
        config.url, 
        {
            ...(config.headers && { headers: config.headers }),
            ...(config.responseType && { responseType: config.responseType })
               
         }
        );

    return response;
}



