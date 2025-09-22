import Image from "next/image";

import phoneImage from "../assets/phone.png";
import iconPhone from "../assets/icon-phone.svg"
import iconSolutions from "../assets/icon-solutions.svg"
import iconOptions from "../assets/icon-options.svg"
import iconCard from "../assets/icon-card.svg"

export function About() {
    return (
        <section className="bg-[#fffaf4] py-16 overflow-hidden">
            <div className="container px-4 mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap 12 items-center">

                    <div className="space-y-6 ml-8">
                        <p className="text-orange-500 font-bold mb-10" data-aos="fade">SERVIÇOS EXCLUSIVOS</p>

                        <h1 className="text-6xl font-bold py-7" data-aos="fade">Gerencie suas finanças sem sair de casa</h1>

                        <p className="mb-15" data-aos="fade">
                            Veja como você pode cuidar das suas finanças pelo app Itaú de forma segura, rápida e o melhor, no conforto da sua casa.
                        </p>

                        <ul className="space-y-8">
                            <li className="flex items-center gap-2" data-aos="flip-up" data-aos-delay="100">
                                <Image
                                    src={iconPhone}
                                    alt="Icone de telefone"
                                />
                                Acompanhar sua conta, fazer transferências e pagamentos de onde estiver
                            </li>
                            <hr className="opacity-20" />
                            <li className="flex items-center gap-2" data-aos="flip-up" data-aos-delay="200">
                                <Image
                                    src={iconSolutions}
                                    alt="Icone de soluções"
                                />
                                Soluções de empréstimos e renegociação para organizar suas finanças
                            </li>
                            <hr className="opacity-20" />
                            <li className="flex items-center gap-2" data-aos="flip-up" data-aos-delay="300">
                                <Image
                                    src={iconOptions}
                                    alt="Icone de opções"
                                />
                                Diversas opções de investimentos, de acordo com o seu perfil de investidor
                            </li>
                            <hr className="opacity-20" />
                            <li className="flex items-center gap-2" data-aos="flip-up" data-aos-delay="400">
                                <Image
                                    src={iconCard}
                                    alt="Icone de cartão"
                                />
                                Acompanhe a fatura do seu cartão de crédito e faça compras online com seu cartão virtual
                            </li>
                        </ul>
                    </div>

                    <div className="relative">
                        <div className="relative w-full rounded-3xl overflow-hidden">
                            <Image
                                src={phoneImage}
                                alt="Foto do celular"
                                quality={100}
                                className="object-cover mx-auto hidden lg:block"
                                priority
                                data-aos="fade-up"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}