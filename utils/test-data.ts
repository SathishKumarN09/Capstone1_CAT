import { randomUUID } from 'node:crypto';
import type { RegistrationDetails } from '../pages/auth.page';
import registrationData from '../testdata/registration-data.json';

export type UserData = RegistrationDetails;

export function createUserData(): UserData {
  const uniqueId = randomUUID().replace(/-/g, '');
  return {
    name: `Capstone User ${uniqueId}`,
    email: `capstone.${uniqueId}@example.com`,
    password: `Pw-${uniqueId}!`,
    firstName: 'Capstone',
    lastName: 'Tester',
    mobileNumber: '3145550100',
    ...registrationData,
  };
}
