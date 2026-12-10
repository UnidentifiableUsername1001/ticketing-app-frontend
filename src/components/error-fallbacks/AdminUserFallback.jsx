import { getErrorMessage } from "react-error-boundary";

export function AdminUserFallback({ error, resetErrorBoundary }) {
    return (
        <div role="alert"
            className="
                bg-white w-150 mx-auto rounded-xl border border-wiseGrey4/25
                p-7 font-lato grid grid-rows-[auto_1fr] gap-5 relative top-20 shadow-xl
                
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