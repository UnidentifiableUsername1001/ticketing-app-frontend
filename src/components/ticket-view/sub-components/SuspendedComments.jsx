export function SuspendedComments() {
    return (
        <div className='flex flex-col flex-1 min-h-0 pb-5 font-lato'>
            <div className="flex flex-col gap-3 flex-1 min-h-0 overflow-y-auto">
                <div 
                    className="
                        rounded-lg
                        flex flex-col mx-4 border border-wiseGrey4/30
                    "
                >
                     
                    <div 
                        className='
                            flex flex-col 
                            bg-wiseGrey4/20 p-2 rounded-lg animate-pulse
                    '>
                        <h2
                            className='
                                opacity-0
                            '
                        >
                            .
                        </h2>
                        <p
                            className=''
                        >
                            <span className='opacity-0'>
                                .   
                            </span>
                        </p>
                    </div>
                    <div
                        className="
                            py-15 bg-wiseGrey4/10 animate-pulse
                        "
                    >
                        <span className="opacity-0">.</span>
                    </div>  
                </div>
                <div className='flex flex-row justify-center shrink-0'>
                    <span className="opacity-0">.</span>
                </div>
                <div
                    className='
                            mx-4 flex flex-col border border-wiseGrey4/30
                    '
                >
                    {Array.from({length: 6}, (_, i) => i + 1).map((item, index) => (
                        <div key={index} 
                            className='
                                
                            '>
                            <div 
                                className='
                                bg-wiseGrey4/30 p-2 animate-pulse
                                    
                                '
                            >
                                <span className='opacity-0'>
                                    .
                                </span>
                            </div>
                            <div
                                className="
                                    p-5 bg-wiseGrey4/10 animate-pulse
                                "
                            >
                                <span className='opacity-0'>
                                    .
                                </span>
                            </div>                           
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}