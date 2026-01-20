

import React from 'react'

function Offer() {


    const Data = [
        {
            icon: "/security.png " ,
            hading : "Cardano Debit-Cards" ,
            text : " Cardano, simplified. The debit card that makes crypto spending easy."
        },

        {
            icon: "/Group 22.png " ,
            hading : "Solutions for business" ,
            text : "Empowering businesses with effortless crypto payments and seamless fiat solutions."
        },

        {
            icon: "/cein.png " ,
            hading : "On & Off Ramp" ,
            text : " Fiat meets crypto, effortlessly buy, sell, and manage."
        },
    ]


    return (
    <>
    <section className='items-center px-10 md:px-16 lg:px-20 mt-15'>
        <h1 className='text-2xl md:text-3xl font-semibold text-center mb-5'>What do we offer?</h1>

        
            <div className='grid grid-cols-1 sm:grid-cols-3 gap-2 '>
                {Data.map((item ,i)=>{
                        return <div key={i} className='flex '>
                            
                            <img src={item.icon} alt="" className='px-2 py-2 rounded-2xl  bg-[#3D3F54] w-15 h-12 mr-2'/>
                            
                        
                        <div>
                            <h1 className='text-xl lg:text-2xl  mb-2'>{item.hading}</h1>
                        <p className='text-sm text-gray-400'>{item.text}</p>
                        </div>
                        </div>
                })}
            </div>

        
    </section>
    </>
    )
}

export default Offer