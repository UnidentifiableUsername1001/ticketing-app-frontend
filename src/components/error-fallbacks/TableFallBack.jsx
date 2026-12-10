import { getErrorMessage } from "react-error-boundary";

export function TableFallBack({ error, resetErrorBoundary }) {
    return (
        <div role="alert"
            className="
                flex flex-col gap-5
            "
        >
            <p
                className="
                    text-3xl font-lato text-wiseGrey1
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