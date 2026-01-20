

import React from 'react'
import { Button } from '@heroui/button'

function Davit() {
    return (
    <>
    <section className='flex flex-col-reverse sm:flex-row px-10 md:px-15 lg:px-20 mt-25'>
        <div className='mt-20 '>
            <h1 className='text-white text-2xl md:text-3xl font-bold'>Wern Debit Card</h1>

            <p className='text-sm md:text-medium text-gray-400 mt-5'>More than just a card, it's a bridge to a new financial experience. Embrace the simplicity and security of spending your Cardano with the Wern Card.</p>

            <div className='mt-10'>
                <Button  className='bg-[#772AB3] text-white rounded-full'>Create New Card</Button>
            <p className='text-[#772AB3] mt-5'>Will be available soon</p>
            </div>
        </div>

        <img src="/devitCard.svg" alt="" />
    </section>
    </>
    )
}

export default Davit;