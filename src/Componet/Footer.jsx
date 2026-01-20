
import React from 'react'

    const ListA = ["Investors" , "Features","Book a demo" ,"Security"]
    const ListB = ["Credits Cards" , "Gift Cards","Savings accounts" ,"NFT"]
    const ListC = ["Affiliate programs","Documentationo" ,"Affiliate program"]
    const ListD = ["News" , "License","Site Maps" ,"News"]


    const LinkList = (List , Item )=>(
        <div className='space-y-4'>
            <h5 className='text-md md:text-md font-semibold '>{List}</h5>

            <ul className='text-sm text-gray-300 space-y-2'>
                {Item.map((list , i )=>(
                    <li key={i}>{list}</li>
                ))}
            </ul>

        </div>
    )


function Footer() {



    return (
    <>
    <footer className='bg-[#2928343D] mt-15 md:mt-25 mb-10 px-10 md:px-16 lg:px-24 py-6'>
        <div className='grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-y-20 gap-x-2.5'>
            <div className='space-y-3 col-span-2'>
                <div className='flex gap-3'>
                    <img src="/footerLogo.png" alt="" />
                    <h3 className='text-xl lg:text-2xl'>Wern Finance</h3>
                </div>
                <p className='text-sm text-gray-300 w-60'>Discover the power of our secure and rewarding credit cards</p>
            </div>
            
            {LinkList("About us ", ListA )}
            {LinkList("Products ", ListB)}
            {LinkList("Useful Links ", ListC)}
            {LinkList("Social ", ListD)}
        </div>
    </footer>
    </>
    )
}

export default Footer;