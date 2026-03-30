import React from 'react';
import AuthCard from './AuthCard';
const ToggleTheme = React.lazy(() => import("shell/toggleTheme"));
import { Heading } from '../reusable-component/Heading';


const RightCard = () => {
  return (
    <div className='relative h-full w-full flex items-center justify-center p-8'>
        <div className='flex items-center justify-between'>
            <div className='fixed top-4 left-4 z-50 md:hidden'>
                            <Heading />
                        </div>
            <div className='fixed top-4 right-4 z-50'>
            <ToggleTheme />
        </div>
        </div>
        
            <AuthCard />
    </div>
  )
}

export default RightCard