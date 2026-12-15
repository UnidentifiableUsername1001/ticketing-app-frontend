import { calculateTimeElapsed } from "./ticketConstants";
import { expect, test, describe } from 'vitest';
import { faker } from '@faker-js/faker';

describe('Time elapsed', () => {
    test('returns a string', () => {
        const pastdate = calculateTimeElapsed(faker.date.past());
        expect(pastdate).toBeTypeOf('string');
        
    })

    test('returns null for future dates', () => {
        const futureDate = calculateTimeElapsed(faker.date.future());
        expect(futureDate).toBeNull();
    })

    test('return null if not a date class', () => {
        const randomString = calculateTimeElapsed(faker.string.alpha(20));
        expect(randomString).toBeNull();
    })
})