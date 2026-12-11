import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router';
import { useGetComments, useAddComment } from '../../../hooks/ticket-fetch/useTickets';
import { ReadOnlyEditor } from './ReadOnlyEditor';
import { RichTextEditor } from '../../tip-tap-text-editor/TipTap';
import { calculateTimeElapsed } from '../../../hooks/assorted/ticketConstants';
import { SuspendedComments } from './SuspendedComments';

export function NewComment({mentionsStateFunc, ticketData}) {

    const [searchParams, setSearchParams] = useSearchParams();
    const [showCommentInput, setShowCommentInput] = useState(false);
    const [newComment, setNewComment] = useState(null);
    const { comments, isGettingComments, errorGettingComments } = useGetComments(searchParams);
    const { addComment, isAdding, errorAdding, commentAdded } = useAddComment();

    const pageSelect = (event) => {
        setSearchParams({page: event.target.value});
    }

    let pageNumArr = [];

    if(comments?.totalPages) {
        let n = 0
        while(n < comments?.totalPages) {
            n++
            pageNumArr.push(n)
        };
    }

    const handleCommentSubmit = async () => {
            
            const parser = new DOMParser();
            const parsedBody = parser.parseFromString(newComment, 'text/html');
            
            const idArr = parsedBody.querySelectorAll('[data-id]');
            
            const mentionIds = Array.from(idArr).map(node => node.getAttribute('data-id'));
            
            mentionsStateFunc(mentionIds);

            let payload = {
                bodyText: newComment,
                mentions: mentionIds
            };
            
            await addComment(payload, {
                onSuccess: () => {
                    setNewComment(null)
                    setShowCommentInput(!showCommentInput)
                }
            });
        };

    if(isGettingComments) return (
        <><SuspendedComments/></>
    )

    if(errorGettingComments) return (
        <></>
    )
    
    return (
        <div className='flex flex-col flex-1 min-h-0 pb-5 font-lato'>
            <div className="flex flex-col gap-3 flex-1 min-h-0 overflow-y-auto">
                <div 
                    className="
                         border border-wiseGrey4/40 rounded-lg
                        flex flex-col gap-3 mx-4
                    "
                >
                     
                    <div 
                        className='
                            flex flex-col gap-2
                            bg-wiseRose5 p-2 rounded-lg
                    '>
                        <h2
                            className='
                                text-lg font-bold rounded-lg
                            '
                        >
                            Description
                        </h2>
                        <p
                            className='flex flex-row gap-1 place-items-center'
                        >
                            <span className='font-lato font-bold text-wiseGrey3 text-sm'>
                                {ticketData?.createdBy?.firstName + " " + ticketData?.createdBy?.lastName + " "}
                            </span>
                            <span className='text-wiseGrey3 font-lato italic text-sm'>
                                {calculateTimeElapsed(ticketData?.createdAt)}
                            </span>
                        </p>
                    </div>
                    {ticketData
                        ? <ReadOnlyEditor inputText={ticketData?.description?.bodyText} />
                        : 'Description loading...'}  
                </div>
                <div className='flex flex-row justify-center shrink-0'>
                    <div className={`flex flex-row`}>
                        <div className='flex'>
                            <button 
                                className='page-number-button2'
                                type='button' 
                                value={pageNumArr[0]} 
                                onClick={(e) => pageSelect(e)}>
                                    {`<< First`}
                            </button>
                        </div>
                        {comments?.totalPages && pageNumArr !== null ? pageNumArr.map((page, index) => (
                            <>
                                <div className='' key={index}>
                                    <button 
                                        className='page-number-button'
                                        type='button' 
                                        value={page} 
                                        onClick={(e) => pageSelect(e)}>
                                            {page}
                                    </button>
                                </div>
                            </>
                        )) : (<>
                        
                        </>)}
                        <div className='flex'>
                            <button 
                                className='page-number-button2'
                                type='button' 
                                value={comments?.totalPages} 
                                onClick={(e) => pageSelect(e)}>
                                    {`Last >>`}
                            </button>
                        </div>
                    </div>
                </div>
                <div
                    className='
                            mx-4 border border-wiseGrey4/40 rounded-lg
                    '
                >
                    {comments?.results && comments.results.length !== 0 ? comments.results.map((comment, index) => (
                        <div key={index} className='border-b-2 border-wiseGrey4/30'>
                            {comment ? (<>
                                <div 
                                    className='
                                        flex flex-row gap-2 bg-wiseGrey4/20 p-2 
                                        items-center text-sm 
                                    '
                                >
                                    <span className='font-lato font-semibold'>
                                        {comment.postedBy?.firstName + " " + comment.postedBy?.lastName + " "}
                                    </span>
                                    <span className='text-wiseGrey3 font-lato italic text-sm'>
                                        {calculateTimeElapsed(comment.createdAt)}
                                    </span>
                                    {index === 0 
                                        ? (
                                            <span
                                                className='
                                                    italic text-red-600 
                                                '
                                            >
                                                Newest
                                            </span>
                                        )
                                        : (<></>)
                                    }
                                </div>
                                <div className='font-lato mx-2'>
                                    <ReadOnlyEditor inputText={comment.bodyText}/>
                                </div>                           
                            </>) : (<></>)}
                        </div>
                    )) : (
                        <div className='text-wiseGrey4 p-4'>
                            No comments to show...
                        </div>
                    )}
                </div>
            </div>
            <div
                onClick={() => setShowCommentInput(!showCommentInput)} 
                className={`
                    font-lato text-wiseGrey ml-4 mr-8 p-4 h-30 border border-wiseGrey4/30 
                    cursor-text transition hover:text-wiseRose4 hover:border-wiseRose4
                    rounded-lg bg-wiseRose5
                    ${showCommentInput ? 'hidden' : ''}`
                }
                >
                Write a reply...
            </div>
            <div 
                className={`
                    flex flex-col gap-2 ml-4 mr-8 shrink-0
                    ${showCommentInput ? '' : 'hidden'}
                `
                }
            >
                <RichTextEditor stateFunc={setNewComment}/>
                <div className='flex flex-row justify-end gap-2'>
                    <button 
                        type='button'
                        onClick={() => setShowCommentInput(false)} 
                        className='
                            w-20 rounded-lg font-bold hover:bg-wiseGrey4/60
                            transition-all duration-150 cursor-pointer
                        '>
                            Close 
                    </button>
                    <button 
                        type='button'
                        onClick={() => handleCommentSubmit()} 
                        className='button1-no-width w-20 font-bold'>
                            Save 
                    </button>
                </div>
            </div>   
        </div>
    )
}