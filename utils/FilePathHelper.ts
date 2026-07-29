import path from 'path';
import fs from 'fs';

const PROJECT_ROOT = process.cwd();

export function getUploadFilePath(fileName: string): string {
    const filePath = path.join(PROJECT_ROOT, "uploadFiles", fileName);
    if (!fs.existsSync(filePath)) {
        throw new Error(`Upload file not found: ${filePath}`);
    }
    return filePath;
}

export function getAuthFilePath(fileName: string): string {
    const filePath = path.join(PROJECT_ROOT, ".auth/", `${fileName}.json`);
    const dirPath = path.dirname(filePath);
    if (!fs.existsSync(dirPath)) {
        fs.mkdirSync(dirPath, { recursive: true });
    }
    return filePath;
}

export function getAuthSetupFilePath(authFileName: string): string {
    return path.join(PROJECT_ROOT, "Auth", `${authFileName}.setup.ts`);
}

export function getTestFile(testFile: string): string {
    return path.join(PROJECT_ROOT, "tests", `${testFile}.spec.ts`);
}

export function getEnvFilePath(envFileName: string): string {
    const filePath = path.join(PROJECT_ROOT, ".envConfig", `${envFileName}.env`);
    if (!fs.existsSync(filePath)) {
        throw new Error(`Env file not found: ${filePath}`);
    }
    return filePath;
}

export function getTestDataFilePath(fileName: string): string {
    const filePath = path.join(PROJECT_ROOT, ".testData/", `${fileName}.json`);
    const dirPath = path.dirname(filePath);
    if (!fs.existsSync(dirPath)) {
        fs.mkdirSync(dirPath, { recursive: true });
    }
    return filePath;
}