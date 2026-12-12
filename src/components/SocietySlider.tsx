import React, { useState, useRef, useEffect } from 'react';
import { FaInstagram } from 'react-icons/fa';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface Society {
    name: string;
    logo: string;
    description: string[];
    misson: string;
    instagram?: string;
}

const societies: Society[] = [
    {
        name: 'União da Crianças Presbiterianas',
        logo: '/images/ucp_logo_convert.webp',
        description: [
            `A UCP da IPB.SG dedica-se ao ensino bíblico das crianças, proporcionando momentos de aprendizado, adoração e convivência cristã desde cedo. As atividades são planejadas para estimular a fé, a criatividade e a amizade, com músicas, brincadeiras e desafios que fortalecem o amor a Deus e ao próximo.`,
            `Nosso foco é desenvolver líderes servos para a igreja e a sociedade, formando crianças com caráter cristão e uma compreensão sólida da Palavra de Deus. A UCP busca que cada criança se sinta parte da comunidade da igreja, aprendendo a viver com integridade e compaixão.`
        ],
        misson: 'Edificar a fé das crianças, promover comunhão, ensinar princípios bíblicos de maneira lúdica e formar futuros líderes para o serviço de Cristo.',
        instagram: 'https://www.instagram.com/ucp.ipbsg/?hl=pt-br'
    },
    {
        name: 'União Presbiteriana de Adolescentes',
        logo: '/images/upa_logo_convert.webp',
        description: [
            `A UPA da IPB.SG é dedicada a adolescentes que desejam crescer espiritualmente e desenvolver amizade e comunhão dentro da igreja. As atividades incentivam estudo bíblico, oração, participação em projetos e eventos que fortalecem a fé dos jovens.`,
            `A sociedade promove liderança jovem, senso de responsabilidade e engajamento em ações de serviço à igreja e à comunidade. A UPA visa preparar os adolescentes para viverem de forma íntegra e ativa na vida cristã, cultivando princípios bíblicos em todas as áreas de suas vidas.`
        ],
        misson: 'Formar adolescentes comprometidos com Cristo, fortalecendo o conhecimento da Bíblia, a oração, o amor à igreja e a responsabilidade social.',
        instagram: 'https://www.instagram.com/upa_sg/?hl=pt-br'
    },
    {
        name: 'União de Mocidade Presbiteriana',
        logo: '/images/ump_logo_convert.webp',
        description: [
            `A UMP da IPB.SG reúne jovens adultos que desejam crescer em fé, caráter e liderança dentro da igreja. A sociedade oferece estudos bíblicos, reuniões, projetos sociais e eventos que incentivam a maturidade espiritual e a comunhão entre os membros.`,
            `O objetivo da UMP é formar jovens líderes comprometidos com o serviço de Deus e com a edificação da igreja. Os participantes são incentivados a aplicar a Palavra de Deus no dia a dia, desenvolver relacionamentos saudáveis e atuar em ministérios e projetos da congregação.`
        ],
        misson: 'Promover maturidade espiritual, liderança responsável e engajamento cristão ativo na vida da igreja e da comunidade.',
        instagram: 'https://www.instagram.com/ump.ipbsg/?hl=pt-br'
    },
    {
        name: 'Sociedade Auxiliadora Feminina',
        logo: '/images/saf_logo_convert.webp',
        description: [
            `A SAF da IPB.SG é voltada para mulheres que desejam servir, estudar a Bíblia e fortalecer a comunhão dentro da igreja. A sociedade promove encontros, estudos e projetos que estimulam o crescimento espiritual, a amizade e a participação ativa na vida congregacional.`,
            `Além disso, a SAF desenvolve ações de serviço à comunidade, incentivando as mulheres a exercerem seu papel cristão em diferentes contextos. O objetivo é criar um espaço de apoio, aprendizado e fortalecimento da fé, preparando líderes femininas para servir com amor e dedicação.`
        ],
        misson: 'Fomentar estudo bíblico, comunhão feminina, serviço comunitário e desenvolvimento espiritual, fortalecendo o papel das mulheres na igreja e na sociedade.',
    }
];

const SocietySlider: React.FC = () => {
    useEffect(() => {
        societies.forEach(s => {
            const img = new Image();
            img.src = s.logo;
        });
    }, []);

    const [current, setCurrent] = useState(0);
    const cardRef = useRef<HTMLDivElement>(null);

    const scrollToTop = () => {
        if (cardRef.current) {
            const top = cardRef.current.getBoundingClientRect().top + window.scrollY;
            window.scrollTo({ top: top - 140, behavior: 'smooth' });
        }
    };

    const nextSlide = () => {
        setCurrent((prev) => (prev + 1) % societies.length);
        scrollToTop();
    }

    const prevSlide = () => {
        setCurrent((prev) => (prev - 1 + societies.length) % societies.length);
        scrollToTop();
    }

    const society = societies[current];

    return (
        <section className="section bg-brand-50" id="sociedades">
            <div className="container-page">
                <div className="mx-auto max-w-2xl text-center">
                    <h2 className="text-3xl font-semibold text-brand-900 sm:text-4xl">Nossas Sociedades</h2>
                    <p className="mt-5 text-base leading-relaxed text-slate-600">
                        Conheça cada sociedade da nossa igreja e como participam ativamente do crescimento espiritual e comunitário.
                    </p>
                </div>

                {/* Card do slide */}
                <div ref={cardRef} className="mx-auto mt-12 max-w-5xl">
                    <div key={current} className="card animate-fade-in overflow-hidden p-7 sm:p-9">
                        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,300px)_1fr] lg:gap-12">
                            {/* Logo */}
                            <div className="flex justify-center">
                                <img
                                    src={society.logo}
                                    alt={society.name}
                                    title={society.instagram ? "Abrir no Instagram" : ""}
                                    onClick={() => society.instagram && window.open(society.instagram, "_blank")}
                                    className={`h-52 w-52 rounded-3xl object-cover shadow-soft ring-1 ring-brand-100 transition-transform duration-300 sm:h-60 sm:w-60 lg:h-64 lg:w-64 ${society.instagram ? 'cursor-pointer hover:scale-105' : ''}`}
                                />
                            </div>

                            {/* Informações */}
                            <div className="text-left">
                                <h3 className="text-2xl font-semibold text-brand-900">{society.name}</h3>
                                <div className="mt-4 space-y-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                                    {society.description.map((para, idx) => (
                                        <p key={idx} className="text-left">{para}</p>
                                    ))}
                                </div>
                                <p className="mt-5 border-l-2 border-brand-200 pl-4 text-left text-sm leading-relaxed text-slate-600 sm:text-base">
                                    <strong className="font-semibold text-brand-800">Missão:</strong> {society.misson}
                                </p>

                                {society.instagram && (
                                    <div className="mt-7 flex justify-start">
                                        <a
                                            href={society.instagram}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="btn rounded-full bg-pink-600 px-6 py-2.5 text-white shadow-soft hover:-translate-y-0.5 hover:bg-pink-700"
                                        >
                                            <FaInstagram className="mr-2" aria-hidden="true" />Instagram
                                        </a>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Navegação e dots */}
                <div className="mt-8 flex items-center justify-center gap-5">
                    <button
                        onClick={prevSlide}
                        aria-label="Sociedade anterior"
                        className="grid h-11 w-11 place-items-center rounded-full border border-brand-200 bg-white text-brand-700 shadow-soft transition-colors duration-200 hover:bg-brand-700 hover:text-white"
                    >
                        <ChevronLeft size={20} aria-hidden="true" />
                    </button>

                    <div className="flex items-center gap-2">
                        {societies.map((societyItem, idx) => (
                            <button
                                key={idx}
                                onClick={() => setCurrent(idx)}
                                aria-label={`Ir para ${societyItem.name}`}
                                aria-current={idx === current}
                                className={`h-2.5 rounded-full transition-all duration-300 ${idx === current ? 'w-7 bg-brand-700' : 'w-2.5 bg-brand-200 hover:bg-brand-300'}`}
                            />
                        ))}
                    </div>

                    <button
                        onClick={nextSlide}
                        aria-label="Próxima sociedade"
                        className="grid h-11 w-11 place-items-center rounded-full border border-brand-200 bg-white text-brand-700 shadow-soft transition-colors duration-200 hover:bg-brand-700 hover:text-white"
                    >
                        <ChevronRight size={20} aria-hidden="true" />
                    </button>
                </div>
            </div>
        </section>
    );
};

export default SocietySlider;
