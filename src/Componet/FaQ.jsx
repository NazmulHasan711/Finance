

import React from 'react'
import { Accordion, AccordionItem } from '@heroui/react'

function FaQ() {

    const Faqs = [
        {
            q: "What credit score do I need to apply for a credit card?",
            a: "The required credit score may vary depending on the specific credit card. Generally, a good to excellent credit score (typically 670 or above) increases your chances of approval for premium credit cards."
        },

        {
            q: "Are there any annual fees associated with the credit card?",
            a: "The required credit score may vary depending on the specific credit card. Generally, a good to excellent credit score (typically 670 or above) increases your chances of approval for premium credit cards."
        },

        {
            q: "How long does it take to receive the credit card once approved?",
            a: "The required credit score may vary depending on the specific credit card. Generally, a good to excellent credit score (typically 670 or above) increases your chances of approval for premium credit cards."
        },

        {
            q: " How can I check my credit card balance and transactions?",
            a: "The required credit score may vary depending on the specific credit card. Generally, a good to excellent credit score (typically 670 or above) increases your chances of approval for premium credit cards."
        },
    ]
    return (
    <>
    <section className='px-10 md:px-20 lg-px-25 mt-10 mb-5'>
        <h2 className='text-center text-2xl lg:text-3xl mb-10'>FAQs</h2>
        <Accordion className=''>
            {Faqs.map(({q,a},i)=>(
                <AccordionItem key={i} title={<h1 className='text-white'>{q}</h1>} aria-label={q} className=''>
                    <span className='text-gray-500'>{a}</span>
                </AccordionItem>
            ))}
        </Accordion>
    </section>
    </>
    )
}

export default FaQ;