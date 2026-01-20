

import React from 'react'
import { Button } from '@heroui/button'

function Davit2() {
    return (
    <>
    <section className='flex flex-col-reverse sm:flex-row px-10 md:px-15 lg:px-20 md:mt-10'>
        
        <img src="/devitCard2.svg" alt="" />
        
        <div className='mt-20 '>
            <h1 className='text-white text-2xl md:text-3xl font-bold'>Find the Perfect Card for You</h1>

            <p className='text-sm text-gray-400 mt-5'>Unlocking the Power of Crypto, Both Virtually and Physically
Manage your crypto effortlessly and spend it seamlessly with Wern. Our virtual card allows for instant and secure online transactions, while the physical Wern Card empowers you to convert and spend your crypto at millions of merchants worldwide. Experience the flexibility and convenience of both options, all within the secure and user-friendly Wern ecosystem.</p>

            <div className='mt-10'>
                <Button  className='bg-[#772AB3] text-white rounded-full'>Learn More</Button>
            
            </div>
        </div>

        
    </section>
    </>
    )
}

export default Davit2