import '@testing-library/jest-dom/vitest'
import { afterAll, afterEach, beforeAll } from 'vitest';
import { setupServer } from "msw/node";
import { cleanup } from '@testing-library/react';
import { http, HttpResponse } from 'msw/http';
import { config } from "./config";
import { testJWTs } from './src/tests/helpers/utils';

const handlers = [
    http.post(`${config.backendUrl}/api/auth/login`, async ({ request }) => {
        return HttpResponse.json({
            message: "User logged in",
            authToken: testJWTs.fullScope
        })
    })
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