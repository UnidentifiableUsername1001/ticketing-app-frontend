import React, {useState} from "react";
import { useNavigate } from "react-router-dom";
import { Outlet } from "react-router-dom";
import { jwtDecode } from "jwt-decode";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faDesktop, faPeopleRoof, faUsersGear } from "@fortawesome/free-solid-svg-icons";
import { ErrorBoundary } from "react-error-boundary";
import { GenericFallback } from "../error-fallbacks/GenericFallback";

export default function AdminCentre({children}) {

    const decoded = jwtDecode(sessionStorage.getItem('auth-token'));
    const navigate = useNavigate();
    const [selectedTab, setSelectedTab] = useState({
            title: 'People & access',
            body: 'Invite users and manage workspace access.',
            icon: faUsersGear,
            endpoint: '/admin-centre/users'
        })

    const availablePages = [
        {
            title: 'People & Access',
            body: 'Invite users and manage workspace access.',
            icon: faUsersGear,
            endpoint: '/admin-centre/users'
        },
        {
            title: 'Teams Management',
            body: 'Define where requests go and who owns them.',
            icon: faPeopleRoof,
            endpoint: '/admin-centre/teams'
        },
        {
            title: 'Workspace',
            body: 'Manage company details and preferences.',
            icon: faDesktop,
            endpoint: '/admin-centre/workspace'
        }
    ];

    const onSelect = (link) => {
        setSelectedTab(link);
        navigate(link.endpoint);
    };

    return (
        <div className="bg-wiseRose5/25 h-full min-h-0">
            <div className="grid grid-rows-[auto_1fr] py-5 mx-10 h-full min-h-0 gap-5">
                <div>
                        <h1 className='font-lato font-extrabold text-wiseGrey1 text-3xl'>
                            {
                                selectedTab?.title
                                ? selectedTab.title
                                : decoded.user.role === 'Admin' 
                                ? 'Administration, simplified'
                                : 'Settings'
                            }
                        </h1>
                        <p
                            className={`
                                    font-lato text-wiseGrey3 mt-2
                                `}
                        >
                            {decoded.user.role === 'Admin'
                                ? 'Manage the people, teams and rules behind every request.'
                                : ' Manage your workspace to your needs'
                            }
                        </p>
                </div>
                <div className={`
                        grid grid-cols-[auto_1fr] gap-4 h-full min-h-0
                    `}>
                    <ul className={`
                            bg-white gap-5 w-fit p-2 rounded-xl border border-wiseGrey4/25
                            flex flex-col h-fit
                        `}>
                        {availablePages.map((link) => (
                            <li key={availablePages.indexOf(link)}
                                onClick={() => onSelect(link)}
                                className={`
                                        text-wiseGrey1 text-xl cursor-pointer group relative
                                        
                                    `}
                            >
                                <FontAwesomeIcon
                                    icon={link.icon}
                                    
                                    className={`
                                            hover:bg-wiseGrey4/30 p-2 transition-all rounded-lg
                                            ${selectedTab?.title === link?.title
                                                ? 'bg-wiseGrey4/70'
                                                : ''
                                            }
                                        `}
                                />
                                <span
                                    className={`
                                            absolute whitespace-nowrap text-wiseGrey5 z-50
                                            px-3 py-1 -mt-9
                                            hidden group-hover:flex group-hover:rounded-xl 
                                            text-sm group-hover:shadow-lg group-hover:ml-13 
                                            group-hover:z-50 transition-all 
                                            delay-500 duration-300 group-hover:bg-wiseGrey1 
                                        `}
                                >
                                    {link.title}
                                </span>
                            </li>
                        ))}
                    </ul>
                    <div
                        className={`
                                h-full min-h-0 mr-10
                            `}
                    >
                        <ErrorBoundary
                            FallbackComponent={GenericFallback}
                        >    
                            <Outlet/>
                        </ErrorBoundary>    
                    </div>
                </div>
            </div>
        </div>
    )
};

