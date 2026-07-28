import { RegisterDetails } from "../Data Object/RegisterData.type";
import { RandomDataGenerator } from "../utils/RandomDataGenerator";

export const PasswordAndConfirmPasswordNotMatched = (): RegisterDetails => ({
    firstName: RandomDataGenerator.generateRandomFirstName(),
    lastName: RandomDataGenerator.generateRandomLastName(),
    email: RandomDataGenerator.generateRandomEmail(),
    telephone: RandomDataGenerator.generateRandomPhoneNumber(),
    password: RandomDataGenerator.generateRandomPassword(),
    confirmPassword: RandomDataGenerator.generateRandomPassword(),
    subscribe: "Yes"
})

export const AlphaNumericPhoneNumber = (): RegisterDetails => {
    const password = RandomDataGenerator.generateRandomPassword();

    return {
        firstName: RandomDataGenerator.generateRandomFirstName(),
        lastName: RandomDataGenerator.generateRandomLastName(),
        email: RandomDataGenerator.generateRandomEmail(),
        telephone: RandomDataGenerator.generateRandomAlphabetical(10),
        password: password,
        confirmPassword: password,
        subscribe: "Yes"
    };
};

export const ValidRegisterData = (): RegisterDetails => {
    const password = RandomDataGenerator.generateRandomPassword();

    return {
        firstName: RandomDataGenerator.generateRandomFirstName(),
        lastName: RandomDataGenerator.generateRandomLastName(),
        email: RandomDataGenerator.generateRandomEmail(),
        telephone: RandomDataGenerator.generateRandomPhoneNumber(),
        password: password,
        confirmPassword: password,
        subscribe: "Yes"
    };
};