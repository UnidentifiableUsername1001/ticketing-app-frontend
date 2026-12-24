import userEvent from "@testing-library/user-event";
import { expect, describe, it } from "vitest";
import LoginPage from "../components/user-auth/loginPage";
import { render, screen, testJWTs } from "./helpers/utils";

describe('Test LoginPage', () => {
    it('button should be present', () => {
        const dashboardRoute = '/dashboard';
        const resetRoute = '/register';

        render(<LoginPage/>, {
            initialEntries: ['/', dashboardRoute, resetRoute]
        })
        const button = screen.getByTestId('login-button');
        expect(button).toBeDefined();
    })
})

