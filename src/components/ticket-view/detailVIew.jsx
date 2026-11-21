import React, { useState, useEffect } from 'react';
import Select from 'react-select';
import { useNavigate, useParams } from 'react-router';
import { useGetAllUsers } from '../../hooks/user-fetch-hooks/useUsers';
import { jwtDecode } from 'jwt-decode';
import { ReadOnlyEditor } from './sub-components/ReadOnlyEditor';
import { style1 } from '../../hooks/assorted/react-select-styles';
import { NewComment } from './sub-components/CommentTile';
import { useUpdateTicketMeta, useGetTicketById } from '../../hooks/ticket-fetch/useTickets';
import { calculateTimeElapsed } from '../../hooks/assorted/ticketConstants';
import { statusMapping } from '../../hooks/assorted/ticketConstants';

function DetailView() {
    const [draftStatus, setDraftStatus] = useState(null);
    const [draftAssignee, setDraftAssignee] = useState(null);
    const [newFollowers, setNewFollowers] = useState(null);

    const { allUsers, allUsersError, allUsersPending } = useGetAllUsers();
    const statusOptions = statusMapping();

    const navigate = useNavigate();
    const params = useParams();

    const { ticket, isGettingTicket, ticketFetchError } = useGetTicketById(params.ticketId);
    const { updateTicket, ticketUpdating, ticketUpdated, errorUpdatingTicket } = useUpdateTicketMeta()

    const decodedJwt = jwtDecode(sessionStorage.getItem('auth-token'));
    const canEditMetaData = decodedJwt.user.department === ticket?.departmentId?._id || decodedJwt.user.role === 'Admin';

    const handleMetaSubmit = () => {

        let payload = {
            assignedTo: draftAssignee?.value,
            status: draftStatus?.value,
            followers: newFollowers
        };
        updateTicket(payload);
    }

    if (isGettingTicket) {
        return (
            <div className='flex items-center justify-center h-full bg-wiseRose5/25'>
                <p className='font-lato text-wiseGrey3 text-lg animate-pulse'>
                    Loading ticket details...
                </p>
            </div>
        );
    }

    if (ticketFetchError || !ticket) {
        return (
            <div className='flex flex-col items-center justify-center h-full gap-4 bg-wiseRose5/25'>
                <p className='font-lato text-wiseGrey1 font-semibold text-xl'>
                    Unable to load ticket
                </p>
                <p className='font-lato text-wiseGrey3 text-sm'>
                    {ticketFetchError?.message || 'The requested ticket could not be found.'}
                </p>
                <button 
                    onClick={() => navigate('/dashboard')}
                    className='button1-no-width px-4 py-1.5'
                >
                    Back to Dashboard
                </button>
            </div>
        );
    }

    return (
        <div className='h-full bg-wiseRose5/25 min-w-275'>
            <div 
                className='
                    grid grid-rows-[auto_1fr]
                    py-5 mx-10 gap-5 h-full min-h-0
                    '>

                {/* Title and initial meta data */}
                <div className='flex flex-row justify-between'>
                    <div
                        className='flex flex-col'
                    >
                        <h1 className='font-lato font-extrabold text-wiseGrey1 text-3xl'>
                            {ticket?.title ? ticket.title : 'No title'}
                        </h1>
                        <p
                            className={`
                                    font-lato text-wiseGrey3
                                `}
                        >
                        Issue #{ticket?.ticketNumber + ' '}
                            - Created by {
                                ticket?.createdBy?.firstName 
                                + ' ' 
                                + ticket?.createdBy?.lastName[0] +'.' 
                                + ' ' 
                                + '-' 
                                + ' '  
                                + calculateTimeElapsed(ticket?.updatedAt)}
                        </p>
                    </div>
                    <div className='content-end'>
                            <button 
                                type='button'
                                onClick={() => handleMetaSubmit()}
                                className={`
                                        ${ticketUpdating
                                            ? 'button1-loading w-32 h'
                                            : 'button1-no-width w-32'
                                        }
                                    `}
                            >
                                    {ticketUpdating 
                                        ? (
                                            <span>Saving...</span>
                                        ) 
                                        : (
                                            <span>Submit</span>
                                        )}
                            </button>
                    </div>
                </div>

                {/* Meta data editing and submission */}
                <div 
                    className={`
                        flex flex-row gap-5 max-h-full min-h-0 
                    `}>

                    <div 
                        className={`
                            flex flex-col gap-3 border border-wiseGrey4/30
                            bg-white p-7 rounded-2xl overflow-hidden flex-1
                        `}>
                        <h3 className='font-lato font-semibold text-xl shrink-0'>Conversation</h3>
                        <div
                            className='
                                border border-wiseGrey4/50 rounded-lg flex flex-col flex-1 min-h-0 overflow-hidden
                            '
                        >
                            <NewComment 
                                urlParams={params.ticketId}
                                description={ticket?.description?.bodyText}
                                mentionsStateFunc={setNewFollowers} />
                        </div>
                    </div>
                    
                    {/* Meta Data */}
                    <div 
                        className={`
                            inner-outer-most flex flex-col gap-5 border border-wiseGrey4/30
                            bg-white p-7 rounded-2xl min-w-100 min-h-0 overflow-y-auto
                        `}>
                        <h1
                            className={`
                                   font-lato text-2xl font-bold 
                                `}
                        >
                            Issue Details
                        </h1>
                        <div className='grid gap-3'>
                            <h3 className='font-lato font-semibold'>Department</h3>
                            <p className='
                                font-lato font-light
                                bg-wiseRose5 px-3 py-1 rounded-lg
                            '>
                                {ticket?.departmentId?.name}
                            </p>
                        </div>
                        <div className='grid gap-3'>
                            <h3 className='font-lato font-semibold '>
                                Request Type
                            </h3>
                            <p className='
                                font-lato font-light
                                bg-wiseRose5 px-3 py-1 rounded-lg
                            '>
                                {ticket?.ticketType}
                            </p>
                        </div>
                        <div className='grid gap-3'>
                            <h3 className='font-lato font-semibold '>Status</h3>
                            <p className='
                                font-lato font-light
                                bg-wiseRose5 px-3 py-1 rounded-lg
                            '>
                                {ticket?.status}
                            </p>
                        </div>
                        <div
                            className='flex flex-col gap-2'
                        >
                            <h3 className='font-lato font-semibold '>
                                Assignee
                            </h3>
                            <p className='
                                font-lato font-light
                                bg-wiseRose5 px-3 py-1 rounded-lg
                            '>
                                {ticket?.assignedTo 
                                    ? ticket?.assignedTo?.firstName + " " + ticket?.assignedTo?.lastName 
                                    : 'Unnassigned'}
                            </p>
                        </div>

                        {/* quasi-form for meta data editing and submission */}
                        {canEditMetaData
                            ? (
                                <div className=' font-lato grid gap-3'>
                                    <label htmlFor='assignedUser' className='font-lato font-semibold text-lg'>
                                        Change assigned user?
                                    </label>
                                    {allUsersError 
                                        ? (
                                            <p>
                                                Error Retrieving users
                                            </p>
                                        ) 
                                        : allUsersPending ? (
                                            <p>
                                                Loading users...
                                            </p>
                                        )
                                        : (
                                            <Select
                                            unstyled
                                            value={draftAssignee}
                                            options={allUsers.map((user) => ({
                                                label: user.firstName + ' ' + user.lastName,
                                                value: user._id
                                            }))}
                                            onChange={(selectedOption) => setDraftAssignee(selectedOption)}
                                            classNames={style1} />
                                        )
                                    }
                                    
                                </div>
                            )
                            : (<></>)
                        }
                        {canEditMetaData
                            ? (
                                <div className='grid gap-3'>
                                    <label htmlFor='status' className='font-lato font-semibold text-lg'>
                                        Change status?
                                    </label>
                                    <Select
                                        unstyled
                                        value={draftStatus}
                                        options={statusOptions}
                                        onChange={(selectedOption) => setDraftStatus(selectedOption)}
                                        classNames={style1} />
                                </div>   
                            )
                            : (<></>)
                        }
                    </div>    
                </div>
            </div>
        </div>
    );
}

export default DetailView;