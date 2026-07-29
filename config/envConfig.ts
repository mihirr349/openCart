import { loadEnvFile } from 'process';
import { getEnvFilePath } from '../utils/FilePathHelper';

// Load env variables
loadEnvFile(getEnvFilePath('.base'));

export const BASE_URL = process.env.BASE_URL as string;

export const LOGIN_URL = process.env.LOGIN_URL as string;

export const REGISTER_URL = process.env.REGISTER_URL as string;

export const FORGOT_PASSWORD_URL = process.env.FORGOT_PASSWORD_URL as string;