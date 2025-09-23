"use client"

import useEmblaCarousel from 'embla-carousel-react'
import { ChevronLeft, ChevronRight, BadgeCheck, ListCheck, CreditCard, Headset } from 'lucide-react'

const services = [
    {
        title: "Free Account",
        description: "All the benefits of an account, with no cost for an indefinite period. We’ll notify you if there are any changes to the terms.",
        icon: <BadgeCheck />,
    },
    {
        title: "My Benefits",
        description: "Unlock perks at every level: free account, no annual fee card, discounts on apps like delivery or Uber, and much more.",
        icon: <ListCheck />,
    },
    {
        title: "No Annual Fee Card",
        description: "Earn up to 2 points for every dollar spent, with no annual fee and all the security and convenience of our app.",
        icon: <CreditCard />,
    },
    {
        title: "Service Your Way",
        description: "Dedicated account manager, 24/7 support every day of the week, via app or phone.",
        icon: <Headset />,
    },

]

export function Services() {

    // Embla carousel setup
    const [emblaRef, emblaApi] = useEmblaCarousel({
        loop: false,
        align: 'start',
        slidesToScroll: 1,
        breakpoints: {
            '(min-width: 768px)': { slidesToScroll: 3 },
        }
    });

    function scrollPrev() {
        emblaApi?.scrollPrev();
    }

    function scrollNext() {
        emblaApi?.scrollNext();
    }

    return (
        <section className="bg-[#e2e6ff38] py-16">
            <div className="container mx-auto px-4" data-aos="fade-up">
                <h2 className="text-3xl font-bold ml-6 mb-12">Benefits of Banking With Us</h2>

                <div className="relative">
                    <div className="overflow-hidden" ref={emblaRef}>
                        <div className="flex">
                            {services.map((item, index) => (
                                <div key={index} className="flex-[0_0_100%] min-w-0 max-w-1xl md:flex-[0_0_calc(100%/2)] px-3">
                                    <article className="bg-[#e2edff] text-black rounded-2xl p-6 space-y-7 flex flex-col">
                                        <div className="flex-1 flex items-start justify-between">
                                            <div className="flex gap-3 select-none">
                                                <span className="text-3xl mt-7">{item.icon}</span>
                                                <div className='h-30 mt-5 mb-8'>
                                                    <h3 className="font-bold text-xl mb-5 my-1">{item.title}</h3>
                                                    <p className="lg:text-lg md:text-sm">{item.description}</p>
                                                </div>
                                            </div>
                                        </div>
                                    </article>
                                </div>
                            ))}
                        </div>
                    </div>
                    <button
                        className="bg-white flex cursor-pointer items-center justify-center rounded-full shadow-lg w-10 h-10 absolute left-3 -translate-y-1/2 -translate-x-1/2 top-1/2 z-10"
                        onClick={scrollPrev}>
                        <ChevronLeft className="w-6 h-6 text-gray-600" />
                    </button>

                    <button
                        className="bg-white flex cursor-pointer items-center justify-center rounded-full shadow-lg w-10 h-10 absolute -right-6 -translate-y-1/2 -translate-x-1/2 top-1/2 z-10"
                        onClick={scrollNext}>
                        <ChevronRight className="w-6 h-6 text-gray-600" />
                    </button>
                </div>
            </div>
        </section>
    )
}
