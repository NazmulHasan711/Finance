

import React from 'react'

function Feedback() {

    const Info = [
        {
            code : "/quatsion.png",
            text: "Great session! Dani was super helpful. She shared some practical advice on how can lorem ip we go about refining our service offerings.",
            logo : "/parson1.png",
            name : "Saide Hossen",
            prof : "UIUX Designer"
        },

        {
            code : "/quatsion.png",
            text: "Great session! Dani was super helpful. She shared some practical advice on how can lorem ip we go about refining our service offerings.",
            logo : "/parson2.png",
            name : "Nazmul Hasan",
            prof : "Back-End Devoloper"
        },

        {
            code: "/quatsion.png",
            text: "Great session! Dani was super helpful. She shared some practical advice on how can lorem ip we go about refining our service offerings.",
            logo : "/parson3.png",
            name : "Masud Rana",
            prof : "Font-End Devoloper"
        },
    ]

    return (
    <>
    <section className='grid grid-cols-1 md:grid-cols-3 px-10 md:px-16 lg:px-20 gap-8 mt-10'>
        {Info.map((item, i)=>(
            <div key={i} className='bg-[#27322F3D] px-8 py-4 rounded-2xl'>
                <img src={item.code} alt="" />
                <p className=' mt-5'>&quot;{item.text}&quot;</p>

                <div className='flex gap-5 mt-10'>
                    <img src={item.logo} alt="" />
                    <div>
                        <h1 className='text-sm'>{item.name}</h1>
                        <p className='text-small'>{item.prof}</p>
                        
                    </div>
                </div>

            </div>
        ))}
    </section>
    </>
    )
}

export default Feedback;