import { loadEnvFile } from 'process';

// Load env variables
loadEnvFile('.envConfig/.base.env');

export const BASE_URL = process.env.BASE_URL as string;
