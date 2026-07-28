import { getAuthFilePath, getTestDataFilePath } from "../utils/FilePathHelper";

// Auth path
export const authPath = ".auth/";
export const adminUserSession = getAuthFilePath('adminUserSession');
export const registrationUser = getAuthFilePath('registrationUser');

// Download folder path
export const downloadFilePath = 'downloadFile/';

// Test Data
export const testDataPath = ".testData/";
export const registeredUserData = getTestDataFilePath('registeredUserData');