import { registeredUserData } from "../config/config";
import { LoginData } from "../Data Object/LoginData.type";
import { RandomDataGenerator } from "../utils/RandomDataGenerator";
import fs from 'fs';

export const UnregisteredUser = (): LoginData => ({
    email: RandomDataGenerator.generateRandomEmail(),
    password: RandomDataGenerator.generateRandomPassword(),
})

export const InvalidPassword = (): LoginData => {

    // Read user credentials from JSON file
    const testDataFile = registeredUserData;

    if (!fs.existsSync(testDataFile)) {
        throw new Error(`Registration data file not found at ${testDataFile}. Please run register setup first.`);
    }

    const user = JSON.parse(fs.readFileSync(testDataFile, 'utf-8'));

    return {
        email: user.email,
        password: RandomDataGenerator.generateRandomPassword(),
    }
}

export const ValidUser = (): LoginData => {

    // Read user credentials from JSON file
    const testDataFile = registeredUserData;

    if (!fs.existsSync(testDataFile)) {
        throw new Error(`Registration data file not found at ${testDataFile}. Please run register setup first.`);
    }

    const user = JSON.parse(fs.readFileSync(testDataFile, 'utf-8'));

    return {
        email: user.email,
        password: user.password,
    }
}