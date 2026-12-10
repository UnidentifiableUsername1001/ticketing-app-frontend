// Default
import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import './App.css';

// Components
import LoginPage from './components/user-auth/loginPage';
import ProtectedRoute from './components/user-auth/ProtectedRoute';
import Dashboard from './components/dashboard/dashboard';
import CreateTicket from './components/create-ticket/createTicket';
import DetailView from './components/ticket-view/detailVIew';
import Navbar from './components/navbar/navbar';
import AdminCentre from './components/admin-centre/adminCentre';
import { Demo } from './components/demo/Demo';
import { AdminTeams } from './components/admin-centre/sub-components/department-components/AdminTeams';
import { AdminUsers } from './components/admin-centre/sub-components/user-components/AdminUsers';
import { Registration } from './components/registration/Registration';
import { PasswordReset } from './components/user-auth/PasswordReset';
import { ToastProvider } from './context/toast-notification/ToastContext';
import { RecentsProvider } from './context/sidebar-recents/RecentsContext';
import { Home } from './components/homepage/homepage';
import { ToastContainer } from './context/toast-notification/ToastContainer';
import { ErrorBoundary } from 'react-error-boundary';
import { GenericFallback } from './components/error-fallbacks/GenericFallback';

// Icons
import { library } from '@fortawesome/fontawesome-svg-core';
import { faComments, 
  faCircleXmark,
  faCircleUser, 
  faBell, 
  faHouse, 
  faPenToSquare, 
  faSquarePlus, 
  faTrashCan, 
  faUser, 
  faIdBadge
} from '@fortawesome/free-regular-svg-icons';

import { 
  faGear,
  faTriangleExclamation,
  faBars,
  faCircleQuestion,
  faArrowLeft, 
  faTrash, 
  faCubesStacked,
  faArrowUpFromBracket, 
  faGlobe, 
  faShield, 
  faBuilding, 
  faChevronDown, 
  faAngleUp, 
  faChalkboardUser, 
  faArrowRightFromBracket, 
  faSquareCheck, 
  faXmark, 
  faScrewdriverWrench,
  faArrowsLeftRightToLine,
  faUserLock,
  faUsersGear,
  faPeopleRoof,
  faDesktop,
  faTrophy,
  faCirclePlus 
} from '@fortawesome/free-solid-svg-icons';


library.add(
  faArrowLeft,
  faTriangleExclamation,
  faTrophy,
  faBars,
  faDesktop,
  faPeopleRoof,
  faUsersGear,
  faCircleQuestion,
  faCircleXmark,
  faUserLock,
  faScrewdriverWrench,
  faArrowsLeftRightToLine,
  faComments, 
  faCircleUser, 
  faGlobe, 
  faCubesStacked, 
  faBell, 
  faHouse, 
  faChevronDown, 
  faChalkboardUser, 
  faAngleUp, 
  faPenToSquare, 
  faArrowRightFromBracket, 
  faSquarePlus, 
  faTrashCan, 
  faUser, 
  faIdBadge, 
  faGear, 
  faShield, 
  faBuilding,
  faTrash,
  faSquareCheck,
  faXmark,
  faArrowUpFromBracket,
);


function App() {

  const location = useLocation();

  return (
    <>
      <ToastProvider>
      <RecentsProvider>
        <div 
          className='flex flex-col h-screen overflow-hidden'>
            <div className={`
                ${window.location.pathname.includes('homepage')
                  ? 'hidden' 
                  : ''}
                flex flex-row gap-3 items-center py-7
                bg-wiseGrey1 h-12 z-50 sticky w-full shrink-0
              `}>
              <span 
                className="
                  ml-4
                  w-8 h-8 rounded-lg bg-wiseRose4 text-wiseGrey1 
                  flex items-center justify-center text-base font-bold">
                  W
              </span>
              <span
                className='
                  font-lato text-wiseGrey5 text-2xl
                '
              >
                WiseTickets
              </span>
            </div>
            <ToastContainer/>
            <main 
              className='flex flex-1 min-h-0 h-full overflow-hidden'>
                <Navbar />
                  <div className='flex-1 overflow-y-auto bg-wiseGrey5'>
                    <ErrorBoundary
                      resetKeys={[location.key]}
                      FallbackComponent={GenericFallback}
                    >
                      <Routes>
                        <Route path='/' element={<Home />} />
                        <Route path='/register' element={<Registration/>} />
                        <Route path="/login" element={<LoginPage />} />
                        <Route path="/password-reset" element={<PasswordReset/>}/>
                        <Route path='/demo-login' element={<Demo/>} />
                        <Route path="/homepage" element={
                            <Home />
                        } />
                        <Route path="/dashboard" element={
                          <ProtectedRoute>
                            <Dashboard />
                          </ProtectedRoute>
                        } />
                        <Route path='/create-ticket' element={
                          <ProtectedRoute>
                            <CreateTicket />
                          </ProtectedRoute>
                        } />
                        <Route path='/ticket/:ticketId' element={
                          <ProtectedRoute>
                            <DetailView/>
                          </ProtectedRoute>
                        } />
                        <Route path='/admin-centre' element={
                          <ProtectedRoute>
                            <AdminCentre/>
                          </ProtectedRoute>
                        }>
                          <Route path='users' element={
                            <ProtectedRoute>
                              <AdminUsers/>
                            </ProtectedRoute>
                          } />
                          <Route path='teams' element={
                            <ProtectedRoute>
                              <AdminTeams/>
                            </ProtectedRoute>
                          } />
                        </Route>
                      </Routes>
                    </ErrorBoundary>
                  </div>
            </main>
          </div>
      </RecentsProvider>
      </ToastProvider>
    </>
  )
}

export default App;
