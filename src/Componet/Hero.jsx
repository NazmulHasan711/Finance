

import React from 'react'
import {Button} from "@heroui/button"
function Hero() {
    return (
    <>
    <section className='flex flex-col-reverse sm:flex-row gap-10 lg:gap-8 md:gap-5 justify-between items-center mt-12 lg:mt-20! xl:mt-12!'>

        <div className='space-y-6! sm:1/2 px-2.5! md:px-10! lg:px-16! xl:px-20!'>
            <h1 className='text-xl md:text-2xl lg:text-3xl!'>Spend your Cardano anywhere, anytime.</h1>
            <p className=''>Our user-friendly platform enables businesses and individuals to seamlessly convert and spend their crypto for everyday purchases.</p>
            <Button className='px-4! bg-[#772AB3] text-white'>Get Started</Button>
        </div>

        <img className='-mr-25 w-10/12 sm:w-1/2' src="/card.png" alt="" />
    </section>
    </>
    )
}

export default Hero