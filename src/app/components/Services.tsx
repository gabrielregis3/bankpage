"use client"

import useEmblaCarousel from 'embla-carousel-react'
import { ChevronLeft, ChevronRight, BadgeCheck, ListCheck, CreditCard, Headset } from 'lucide-react'

const services = [
    {
        title: "Conta grátis",
        description: "Todos os benefícios de uma conta, sem custo por tempo indeterminado. Vamos avisar caso tenha alterações nos termos",
        icon: <BadgeCheck />,
    },
    {
        title: "Minhas Vantagens",
        description: "Vantagens desbloqueadas a cada nível: contra grátis, cartão sem anuidade, desconto em apps como deliver ou Uber e muito mais",
        icon: <ListCheck />,
    },
    {
        title: "Cartão sem anuidade",
        description: "Até 2 pontos por dólar gasto, sem anuidade e com a segurança e praticidade do nosso app",
        icon: <CreditCard />,
    },
    {
        title: "Atendimento do seu jeito",
        description: "Gerente exclusivo, atendimento 24h por dia, todos os dias da semana, pelo app ou telefone",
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
                <h2 className="text-3xl font-bold ml-6 mb-12">Benefícios de ser do nosso Banco</h2>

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
