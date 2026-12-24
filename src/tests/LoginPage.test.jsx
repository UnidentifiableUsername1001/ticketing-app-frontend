import userEvent from "@testing-library/user-event";
import { expect, describe, it } from "vitest";
import LoginPage from "../components/user-auth/loginPage";
import { getByTestId, render, screen } from "./helpers/utils";

describe('Test LoginPage', () => {
    it('Successfully renders login HTML', () => {
        render(<LoginPage/>)

        const toExist = [
            'login-heading',
            'register-link',
            'email-input',
            'reset-password-link',
            'login-button',
            'show-password',
            'password-input'
        ].map((element) => screen.getByTestId(element));

        const notToExist = [
            'error-pop-up',
            'reset-heading'
        ];

        toExist.forEach((item) => {
            expect(item).toBeInTheDocument();

            if(item.getAttribute('data-testid') === 'password-input') {
                expect(item).toHaveAttribute('type', 'password');
            }

            if(item.getAttribute('data-testid') === 'login-button') {
                expect(item).toHaveAttribute('type', 'button')
                expect(item).not.toHaveClass('loading-style')
            }
        })

        notToExist.forEach((item) =>
            expect(screen.queryByTestId(item)).not.toBeInTheDocument()
        );

    })
})

