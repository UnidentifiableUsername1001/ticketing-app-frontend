import { getErrorMessage } from "react-error-boundary";

export function GenericFallback({ error, resetErrorBoundary }) {
    return (
        <div role="alert"
            className="
                p-7 flex flex-col gap-5
            "
        >
            <p
                className="
                    text-3xl font-lato
                "
            >
                We couldn't load this content. Please try again or navigate to a different page.
            </p>
            <button
                className="
                    button1-no-width
                    self-start w-20
                "
                onClick={resetErrorBoundary}
            >
                Retry
            </button>
        </div>
    )
};
