export function SuspendedTable({numOfCols, numOfRows}) {
    return (
        <div
            className='
                w-full flex flex-col gap-2
            '
        >
            <div
                className='
                    bg-wiseGrey4/25 flex flex-row justify-evenly
                    py-3 px-4 gap-4
                '
            >
                {Array.from({length: numOfCols}, (_, i) => i + 1).map((item, index) => (
                    <div
                        key={index}
                        className='
                            bg-wiseGrey4/35 w-full rounded-lg animate-pulse
                        '
                    >
                        <span className='opacity-0'>.</span>
                    </div>
                ))}
            </div>
            <div
                className='
                    flex flex-col gap-4
                '
            >
                {Array.from({length: numOfRows}, (_, i) => i + 1).map((item, index) => (
                    <div
                        key={index}
                        className='
                            bg-wiseGrey4/15 w-full animate-pulse
                            p-2
                        '
                    >
                        <span className='opacity-0'>.</span>
                    </div>
                ))}
            </div>  
        </div>
    )
}