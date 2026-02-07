"use client";
import Image from "next/image";
import { useState } from "react";

const faqs = [
    {
        question: "Do you take insurance?",
        answer: "I am an out-of-network provider. This means I do not bill insurance directly, but I can provide a superbill for you to submit for potential reimbursement."
    },
    {
        question: "What are your rates?",
        answer: "My individual therapy sessions are $250 per 50-minute session. Sliding scale slots are occasionally available."
    },
    {
        question: "Do you have any openings?",
        answer: "I am currently accepting new clients for daytime slots. Evening availability is limited."
    }
];

export default function FAQ() {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    return (
        <section className="w-full bg-secondary py-24 px-6 md:px-12 flex flex-col md:flex-row items-center gap-16">
            {/* Left: Image */}
            <div className="w-full md:w-1/2 flex justify-center md:justify-end md:pr-12">
                <div className="relative w-[300px] h-[400px] md:w-[400px] md:h-[550px] rounded-t-[1000px] overflow-hidden">
                    <Image
                        src="/images/faq-flowers.png"
                        alt="Dried flowers aesthetic"
                        fill
                        className="object-cover"
                    />
                </div>
            </div>

            {/* Right: Content */}
            <div className="w-full md:w-1/2 max-w-xl">
                <h2 className="text-4xl md:text-5xl font-serif text-primary mb-12">
                    FAQs
                </h2>

                <div className="space-y-6">
                    {faqs.map((faq, index) => (
                        <div key={index} className="border-b border-primary/20 pb-6">
                            <button
                                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                                className="w-full flex items-center justify-between text-left group"
                            >
                                <span className="text-xl md:text-2xl font-serif text-primary group-hover:opacity-70 transition-opacity">
                                    {faq.question}
                                </span>
                                <span className="text-2xl font-light text-primary/50">
                                    {openIndex === index ? "−" : "+"}
                                </span>
                            </button>
                            <div
                                className={`grid transition-all duration-300 ease-in-out ${openIndex === index ? "grid-rows-[1fr] opacity-100 mt-4" : "grid-rows-[0fr] opacity-0"
                                    }`}
                            >
                                <div className="overflow-hidden">
                                    <p className="text-primary/80 leading-relaxed font-light">
                                        {faq.answer}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
