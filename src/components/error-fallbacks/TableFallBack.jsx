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
                There was an error populating the data:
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
                    w-20 
                    "
                    onClick={resetErrorBoundary}
            >
                Retry
            </button>
        </div>
    )
}