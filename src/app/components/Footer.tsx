
import { FacebookLogoIcon, InstagramLogoIcon, YoutubeLogoIcon, TwitterLogoIcon } from '@phosphor-icons/react/dist/ssr'

export function Footer() {

    return (
        <section className="bg-[#0026ff] py-16 text-white">
            <div className="container mx-auto px-4" data-aos="fade-up">
                <footer className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3 gap-8 mb-12 mt-5 text-center md:text-left">
                    <div>
                        <h3 className="text-lg font-semibold mb-2 cursor-pointer">Termos de uso e privacidade</h3>
                        <h3 className="text-lg font-semibold mb-2 cursor-pointer">Segurança</h3>
                        <h3 className="text-lg font-semibold mb-2 cursor-pointer">Precisa de ajuda?</h3>
                    </div>

                    <div className='space-y-2'>
                        <h3 className="text-lg font-semibold mb-2">Capitais e regiões metropolitanas</h3>
                        <p>4004 4828</p>
                        <h3 className="text-lg font-semibold mb-2">Demais localidades</h3>
                        <p>0800 970 4828</p>
                    </div>

                    <div>
                        <h3 className="text-2xl font-semibold mb-7">Nos Acompanhe</h3>
                        <div className="flex gap-4 max-md:items-center max-md:justify-center max-sm:items-center max-sm:justify-center">
                            <a href="#"><InstagramLogoIcon className="w-8 h-8" /></a>
                            <a href="#"><FacebookLogoIcon className="w-8 h-8" /></a>
                            <a href="#"><YoutubeLogoIcon className="w-8 h-8" /></a>
                            <a href="#"><TwitterLogoIcon className="w-8 h-8" /></a>
                        </div>
                    </div>

                </footer>
                <div className="border-b border-white/20 pb-8"></div>
                <div className='mt-5 text-center space-y-2'>
                    <h3>2025 Banco Pontes Holding S.A. CNPJ: 00.000.000/0001-25</h3>
                    <p>Praça Roberto Leal, 100, Torre Fernando Nogueiras, Parque Jacaré - CEP 12345-678 - São Paulo - Brasil</p>
                </div>
            </div>
        </section>
    )
}
