import fs from 'fs'
import path from 'path';
import { authPath, downloadFilePath, testDataPath } from '../../config/config';

const deleteFolderContents = (folderPath: string) => {

    if (!fs.existsSync(folderPath)) {
        console.log(`⚡ Folder does not exist, skipping delete.`);
        return;
    }

    fs.readdirSync(folderPath)
        .filter(file => file !== '.gitkeep')
        .forEach(file =>
            fs.rmSync(path.join(folderPath, file), { recursive: true, force: true })
        );
    console.log(`🗑️ Deleted folder: ${folderPath}`);
}

async function globalTeardown() {
    deleteFolderContents(authPath);
    deleteFolderContents(testDataPath);
    deleteFolderContents(downloadFilePath);
}

export default globalTeardown;