import '@testing-library/jest-dom/vitest'
import { afterAll, afterEach, beforeAll } from 'vitest';
import { setupServer } from "msw/node";
import { cleanup } from '@testing-library/react';

const handlers = [
    
];

export const server = setupServer(...handlers);

beforeAll(() => server.listen({
    onUnhandledFrame: 'error'
}));
afterEach(() => {
    server.resetHandlers()
    cleanup();
    sessionStorage.clear();
});
afterAll(() => server.close());