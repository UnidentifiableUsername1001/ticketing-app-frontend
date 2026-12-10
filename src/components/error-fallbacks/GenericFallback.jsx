import { getErrorMessage } from "react-error-boundary";

export function GenericFallback({ error, resetErrorBoundary }) {
    return (
        <div role="alert">
            <p
                className="
                    text-3xl font-lato
                "
            >
                There was an error during render:
            </p>
            <pre
                className="
                    font-lato
                "
            >
                {getErrorMessage(error)}
            </pre>
            <button
                className="
                    button1-no-width
                "
                onClick={resetErrorBoundary}
            >
                Retry
            </button>
        </div>
    )
};
