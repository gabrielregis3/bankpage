import Image from 'next/image';

import womanImg from '../assets/woman.png'
import bgHero from '../assets/bg-hero.jpg'
import btnApple from '../assets/btn-apple-store.svg'
import btnGoogle from '../assets/btn-google-play.svg'
import arrowExplore from '../assets/arrow-explorer.svg'

export function Header() {
    return (
        <section className="text-white relative overflow-hidden">
            <div>
                <Image
                    src={bgHero}
                    alt="Background"
                    fill
                    sizes="100vw"
                    priority
                    className="object-cover"
                />
                <Image
                    src={womanImg} //small image
                    alt="Foto da cliente"
                    fill
                    sizes="100vw"
                    priority
                    className="object-cover opacity-60 lg:hidden"
                />
                <div className="absolute inset-0 bg-black opacity-30 lg:hidden"></div>
            </div>
            <div className="container mx-auto pt-16 pb-16 md:pb-0 px-4 relative">
                <article className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <div className="space-y-6">
                        <h1 className="text-4xl md:text-4xl lg:text-6xl font-bold leading-20" data-aos="fade-down" data-aos-delay="300">
                            Tenha seu banco na palma da mão
                        </h1>

                        <p className="text-2xl lg:text-2xl" data-aos="fade-down" data-aos-delay="300">
                            Todas as operações que você precisa em um só lugar. Simples, completo e feito pra você.
                        </p>

                        <div className="flex gap-x-4 mt-25">
                            <a href="#" target="_blank"
                                className="px-5 py-2 rounded-md font-semibold flex items-center justify-center w-fit gap-2">
                                <Image src={btnGoogle} alt="Botão do Google Play" data-aos="flip-left" data-aos-delay="400"/>
                            </a>

                            <a href="#" target="_blank"
                                className="px-5 py-2 rounded-md font-semibold flex items-center justify-center w-fit gap-2">
                                <Image src={btnApple} alt="Botão da Apple Store" data-aos="flip-right" data-aos-delay="400"/>
                            </a>
                        </div>

                        <div className='ml-40 md:ml-2 lg:ml-2 flex mb-20 mt-30' data-aos="fade" data-aos-delay="600">
                            <Image
                                src={arrowExplore}
                                alt="Continue explorando"
                                className="object-contain"
                                sizes="(max-width: 768px) 0vw, 50vw"
                                quality={100}
                                priority
                            />
                            <p className='ml-4'>Continue explorando</p>
                        </div>
                    </div>

                    <div className="hidden lg:block h-full relative">
                        <Image
                            src={womanImg} //big image
                            alt="Foto da cliente"
                            fill
                            className="object-contain"
                            sizes="(max-width: 768px) 0vw, 50vw"
                            quality={100}
                            priority
                        />
                    </div>
                </article>
            </div>
        </section>
    )
}