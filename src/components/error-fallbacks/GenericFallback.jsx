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
                There was an error during render:
            </p>
            <p
                className="
                    font-lato max-w-200
                "
            >
                {getErrorMessage(error)}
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
