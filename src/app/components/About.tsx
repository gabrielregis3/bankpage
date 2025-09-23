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
                        <p className="text-orange-500 font-bold mb-10" data-aos="fade">EXCLUSIVE SERVICES</p>

                        <h1 className="text-6xl font-bold py-7" data-aos="fade">Manage your money with no hassle, wherever you are</h1>

                        <p className="mb-15" data-aos="fade">
                            Discover how to take care of your finances in a practical, fast, and comfortable way, all from home.
                        </p>

                        <ul className="space-y-8">
                            <li className="flex items-center gap-2" data-aos="flip-up" data-aos-delay="100">
                                <Image
                                    src={iconPhone}
                                    alt="Phone icon"
                                />
                                Full account control: make transfers, payments, and track your balance in real time
                            </li>
                            <hr className="opacity-20" />
                            <li className="flex items-center gap-2" data-aos="flip-up" data-aos-delay="200">
                                <Image
                                    src={iconSolutions}
                                    alt="Solutions icon"
                                />
                                Financial organization: access loans, renegotiation options, and tools to plan for the future
                            </li>
                            <hr className="opacity-20" />
                            <li className="flex items-center gap-2" data-aos="flip-up" data-aos-delay="300">
                                <Image
                                    src={iconOptions}
                                    alt="Options icon"
                                />
                                Investments made easy: choose from different options according to your profile
                            </li>
                            <hr className="opacity-20" />
                            <li className="flex items-center gap-2" data-aos="flip-up" data-aos-delay="400">
                                <Image
                                    src={iconCard}
                                    alt="Card icon"
                                />
                                Digital credit card: track your statement and shop online securely
                            </li>
                        </ul>
                    </div>

                    <div className="relative">
                        <div className="relative w-full rounded-3xl overflow-hidden">
                            <Image
                                src={phoneImage}
                                alt="Photo of a phone displaying the app interface"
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