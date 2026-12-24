import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { AuthProvider } from "../../context/authContext";
import { ToastProvider } from "../../context/toast-notification/ToastContext";
import { RecentsProvider } from "../../context/sidebar-recents/RecentsContext";
import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import jwt from 'jsonwebtoken';

const customRender = (ui, { initialEntries = ['/'], ...renderOptions } = {}) => {

    const testQueryClient = new QueryClient({
        defaultOptions: {
            queries: {
                retry: false
            }
        }
    })

    const contextWrapper = ({ children }) => {
        return (
            <QueryClientProvider client={testQueryClient}>
                <MemoryRouter
                    initialEntries={initialEntries}
                > 
                    <AuthProvider>
                        <ToastProvider>
                            <RecentsProvider>
                                {children}
                            </RecentsProvider>
                        </ToastProvider>
                    </AuthProvider>
                </MemoryRouter>
            </QueryClientProvider>
        )
    }
    return render(ui, { wrapper: contextWrapper, ...renderOptions })
};

export const testJWTs = {
    fullScope: jwt.sign({
        user: {
            id: '12345',
            role: 'Admin',
            companyId: '12345',
            department: '12345',
            scope: 'user_scope'
        },
    }, 'SuperSecret', { expiresIn: '1h' }),

    passwordResetScope: jwt.sign({
        user: {
            id: '12345',
            scope: 'password_reset_only'
        },
    }, 'SuperSecret', { expiresIn: '1h' }),
}

export * from '@testing-library/react'

export { customRender as render}