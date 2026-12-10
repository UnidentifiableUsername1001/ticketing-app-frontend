import { getErrorMessage } from "react-error-boundary";

export function AdminDeptFallback({ error, resetErrorBoundary }) {
    return (
        <div role="alert"
            className="
                absolute inset-0 z-40 bg-white rounded-2xl
                border-l border-wiseGrey4/50 h-full shadow-[-5px_0_10px_-9px]
                p-7 flex flex-col gap-5
                
            "
        >
            <p
                className="
                    text-2xl font-lato text-wiseGrey1
                "
            >
                We couldn't load this content. Please try again or navigate to a different page.
            </p>
            <button
                className="
                    button1-no-width
                    w-20 
                    "
                    onClick={resetErrorBoundary}
            >
                Retry
            </button>
        </div>
    )
}