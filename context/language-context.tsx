"use client"

import React, { createContext, useContext, useState, useEffect } from "react"

export type Language = "en" | "so"

export const translations = {
    en: {
        // Nav
        nav_home: "Home",
        nav_guidance: "Guidance & Vision",
        nav_partnerships: "University Partners",
        nav_services: "Our Services",
        nav_leadership: "Leadership",
        nav_counsel_btn: "Executive Counsel",

        // Hero
        hero_badge: "GLOBAL EDUCATION & CORPORATE TRAINING AGENCY",
        hero_title_1: "Pioneering Your Future With",
        hero_title_2: "Bright Cast Agency",
        hero_desc: "Optimal Education Network is a pioneer in making it feasible for people to fulfill their educational and career ambitions. Supporting them in their journeys, uplifting their careers, and linking them with the ideal course and university worldwide.",
        hero_cta_services: "Explore Our Services",
        hero_cta_consult: "Book Executive Consultation",
        hero_stat_students: "Students Recruited & Guided",
        hero_stat_universities: "Global University Partners",
        hero_stat_satisfaction: "Client Success Rate",

        // Mission & Vision
        mission_badge: "OUR MISSION & VISION",
        mission_title: "Empowering Ambitions, Building Prosperous Futures",
        mission_card_title: "OUR MISSION",
        mission_card_desc: "To uplift the dreams of aspiring students and professionals by providing an innovative and future-ready learning ecosystem in order to cultivate knowledge while enabling them to seize the best opportunities and transform dreams into reality. To tailor empowered innovative experiences for organizations as we provide efficient and state-of-the-art services while inspiring people, preserving the essence of diversity, and nurturing long-term relationships so our clients reach their full potential socially and technically.",
        vision_card_title: "OUR VISION",
        vision_card_desc: "To be a renowned global educational network by creating learning opportunities where people can thrive and enjoy sustainable success.",

        // Services
        services_badge: "OUR SERVICES",
        services_title: "Comprehensive Services For Students & Leaders",
        services_desc: "Tailored educational advisory, university collaboration, event management, and business turnaround consulting.",

        s1_title: "Tertiary Education Consultancy",
        s1_desc: "Offering course advisory, career counseling, and student recruitment to link ambitious learners with top global institutions.",
        s2_title: "University Learning Centers",
        s2_desc: "We bring education to prospective clients through strategic collaboration with reputed universities worldwide, specializing in corporate training & executive education.",
        s3_title: "Event Management for Higher Education",
        s3_desc: "Organizing education fairs and international university expos for institutions and prospective students aiming to advance their academic path.",
        s4_title: "Business Solution Consultancy",
        s4_desc: "Assisting business owners whose enterprises face downward spirals with proven strategic formulas and growth solutions to revive performance.",

        // University Partners Section
        partners_badge: "WORLDWIDE ACADEMIC NETWORK",
        partners_title: "Strategic University Collaborations",
        partners_desc: "Connecting students and corporate executives with renowned international higher education institutions.",

        // Corporate Training Highlight
        corporate_badge: "CORPORATE WORKFORCE EMPOWERMENT",
        corporate_title: "Industry-Leading Executive Training Programs",
        corporate_desc: "Our corporate training programs delivered with the industry's finest empower the client workforce to advance and achieve sustainable success in every component and dimension to become competent and concrete. Bright Cast Agency plays a vital role by linking up executives and professionals with the support they need in development to help them reach the next level.",

        // Founder Leadership
        leadership_badge: "AGENCY FOUNDER & PRINCIPAL CONSULTANT",
        leadership_title: "Leadership Behind Bright Cast Agency",
        leadership_sub: "Guiding students, professionals, and organizations toward global academic & corporate success.",
        founder_role: "Founder, CEO & Principal Educational Strategist",
        founder_specialty: "Executive Leadership & Global Academic Consultancy",
        founder_desc: "Founder and principal owner of Bright Cast Agency with 6 years of dedicated experience empowering students, executives, and organizations through strategic academic advisory, corporate training, and educational transformation.",
        founder_cta: "Book Consultation With Mohamed Mohamud Gure",

        // Footer & Contact
        footer_briefing_badge: "EXECUTIVE BRIEFING",
        footer_briefing_title: "Ready to Lead with Bright Cast Agency?",
        footer_briefing_desc: "Connect directly with our senior strategy council. Whether planning university admissions, corporate training, or business turnaround consulting, we provide high-conviction guidance.",
        form_name: "Full Name / Title",
        form_email: "Executive Email",
        form_message: "Strategic Focus / Project Scope",
        form_submit: "Submit Executive Briefing Request",
        form_success_title: "Consultation Request Received",
        form_success_desc: "Thank you. A Bright Cast Agency partner will review your inquiry and initiate contact within 24 hours.",

        // Developer Credit
        dev_title: "WEBSITE DESIGNER & LEAD DIGITAL ENGINEER",
        dev_name: "Ismail Abdullahi Mohamud",
        dev_degree: "Bachelor of Information Technology (B.Sc IT) • 25 Years Old",
        dev_desc: "Architected & Engineered the high-performance liquid-glass digital web platform for Bright Cast Agency. Specialist in Next.js, full-stack web platforms, and enterprise IT solutions.",

        // General
        lang_switch: "Language",
    },
    so: {
        // Nav
        nav_home: "Halka Hore",
        nav_guidance: "Hadafka & Hiigsiga",
        nav_partnerships: "Jaamacadaha Bahda La Ah",
        nav_services: "Adeegyadayada",
        nav_leadership: "Hoggaanka",
        nav_counsel_btn: "Talo-bixin Fulinta",

        // Hero
        hero_badge: "WAKALADA WAXBARASHADA DHEEREE ADDUUNKA & TABABARADA SHIRKADHAHA",
        hero_title_1: "Waddada Mustaqbalkaaga Waxaa Furaysa",
        hero_title_2: "Bright Cast Agency",
        hero_desc: "Bright Cast Agency waa hormuud u fududeeya dadka inay rumeeyaan hamigooda waxbarasho iyo midka shaqo. Waxay taageertaa safarkooda, kor u qaaddaa shaqadooda, waxayna ku xoolaysaa koorsada iyo jaamacadda ugu habboon caalamka oo dhan.",
        hero_cta_services: "Fiiri Adeegyadayada",
        hero_cta_consult: "Book Talo-bixin",
        hero_stat_students: "Arday la Diiwaangeliyay & la Hagay",
        hero_stat_universities: "Jaamacado Bahda la Ah",
        hero_stat_satisfaction: "Heerka Guusha Macaamiisha",

        // Mission & Vision
        mission_badge: "HADAF & HIIGSI",
        mission_title: "Dhiirrigelinta Hamiga, Dhisidda Mustaqbal Barwaaqo Ah",
        mission_card_title: "HADAF (MISSION)",
        mission_card_desc: "Inaan kor u qaadno riyooyinka ardayda iyo xirfadlayaasha hiigsiga leh iyadoo loo marayo nidaam waxbarasho oo cusub oo u diyaarsan mustaqbalka, si loo beero aqoon loona siiyo fursadaha ugu wanaagsan si ay riyooyinkooda ugu beddelaan dhab. Sidoo kale inaan siino khibrado horumarineed oo cusub ururada annaga oo bixinayna adeegyo hufan oo heer sare ah, dhiirrigelinayna dadka, dhowrayna kala duwanaansha, iyo korinta xiriirro waara.",
        vision_card_title: "HIIGSI (VISION)",
        vision_card_desc: "Inaan noqono nidaam waxbarasho oo caalamka oo dhan laga aqoonsan yahay iyadoo la abuurayo fursado waxbarasho oo ay dadku ku barwaaqoobaan una gaaraan guul waarta.",

        // Services
        services_badge: "ADEEGYADAYADA",
        services_title: "Adeegyo Dhammaystiran Oo Ardayda & Hoggaamiyeyaasha Loo Bixiyo",
        services_desc: "Talo-bixin waxbarasho oo gaar ah, iskaashiga jaamacadaha, qabandqaabada events ka, iyo talo-bixinta dib-u-soo-celinta ganacsiyada.",

        s1_title: "Talo-bixinta Waxbarashada Sare",
        s1_desc: "Bixinta talo-bixinta koorsada, hanuuninta shaqada, iyo qorista ardayda si loogu xiro ardayda waxbarta hay'adaha ugu sareeya caalamka.",
        s2_title: "Xarumaha Waxbarashada Jaamacadaha",
        s2_desc: "Waxaan waxbarashada u bringsaynaa macaamiishayada iyadoo loo marayo iskaashi istaraatiiji ah oo naga dhexeeya jaamacado caan ah oo caalamka dhan ku yaal, annagoo ku taqasusnay tababarada shirkadaha & waxbarashada fulinta.",
        s3_title: "Maamulidda Munaasabadaha Waxbarashada Sare",
        s3_desc: "Qabaynta events ka waxbarashada ee hay'adaha waxbarashada sare iyo ardayda rajaynaysa inay sii wataan waxbarashadooda sare.",
        s4_title: "Talo-bixinta Xalalka Ganacsiga",
        s4_desc: "Waxaan caawinaa milkiilayaasha ganacsiyada ee ganacsiyadoodu hoos u dhacayaan iyadoo loo marayo qaabab iyo xalal la tijaabiyay si dib loogu soo meeleeyo ganacsiga.",

        // University Partners Section
        partners_badge: "SHABAKADDA WAXBARASHADA CAALAMIGA AH",
        partners_title: "Iskaashiga Istaraatiijiga Ah Ee Jaamacadaha",
        partners_desc: "Ku xiridda ardayda iyo fuliyeyaasha shirkadaha jaamacado caalami ah oo caan ah.",

        // Corporate Training Highlight
        corporate_badge: "DHIIRRIGELINTA SHAQAALAHA SHIRKADHAHA",
        corporate_title: "Barnaamijyo Tababar Fulineed Oo Ugu Sareeya Wejiga Ganacsiga",
        corporate_desc: "Barnaamijyadayada tababarka shirkadaha ee lagu bixiyo heerka ugu sareeya ee warshadaha waxay siiyaan shaqaalaha macaamiisha awood ay ku horumaraan uguna gaaraan guul waarta meel kasta iyo dhinac kasta. Bright Cast Agency waxay ciyaartaa door muhiim ah iyada oo ku xireysa fuliyeyaasha iyo xirfadlayaasha taageerada ay uga baahan yihiin horumarinta si ay u gaaraan heerka xiga.",

        // Founder Leadership
        leadership_badge: "AASAASAHA WAKALADA & TALA-BIXIYAHA UGU SAREEYA",
        leadership_title: "Hoggaanka Ka Dambeeya Bright Cast Agency",
        leadership_sub: "Haguha ardayda, xirfadlayaasha, iyo ururada dhanka guusha waxbarashada & ganacsiga caalamiga ah.",
        founder_role: "Aasaasaha, CEO & Talo-bixiyaha Ugu Sareeya Waxbarashada",
        founder_specialty: "Hoggaaminta Fulinta & Talo-bixinta Waxbarashada Sare Ee Caalamka",
        founder_desc: "Aasaasaha iyo milkiilaha guud ee Bright Cast Agency oo leh 6 sano oo khibrad gaar ah oo lagu dhiirrigeliyo ardayda, fuliyeyaasha, iyo ururada iyadoo loo marayo talo-bixinta istaraatiijiga ah ee waxbarashada, tababarada shirkadaha, iyo beddelidda waxbarashada.",
        founder_cta: "Book Talo-bixin Mohamed Mohamud Gure",

        // Footer & Contact
        footer_briefing_badge: "WARBIXINTA FULINTA",
        footer_briefing_title: "Diyaar Ma U Tahay Inaad la xariirto Bright Cast Agency?",
        footer_briefing_desc: "Directly ula xiriir kooxda istaraatiijiyada sare. Haddii aad qorsheynayso aqbalida jaamacadaha, tababarka shirkadaha, ama talo-bixinta dib-u-soo-kabashada ganacsiga, waxaan bixinaa Taloyin heer sare ah.",
        form_name: "Magacaaga Buuxa / Darajada",
        form_email: "Email-kaaga Fulinta",
        form_message: "Fikradda Istaraatiijiga / Baaxadda Mashruuca",
        form_submit: "Dir Codsiga Talo-bixinta Fulinta",
        form_success_title: "Codsiga Talo-bixinta Waa La Helay",
        form_success_desc: "Waad mahadsan tahay. Xubnaha Bright Cast Agency waxay dib u eegi doonaan codsigaaga waxayna kulasoo xiriiri doonaan 24 saac gudahood.",

        // Developer Credit
        dev_title: "BILAABAHA SHABAKADDA & ENJINEERKA DIGITAL-KA",
        dev_name: "Ismail Abdullahi Mohamud",
        dev_degree: "Degree-ga Teknoolojiyada Warfaafinta (B.Sc IT) • 25 Sano Jiro",
        dev_desc: "Wuxuu naqshadeeyay oo enjineereeyay madasha shabakadda dhijitaalka ah ee Bright Cast Agency. Waa khabir ku taqasusay Next.js, madal-yada shabakadda buuxa, iyo xalalka enterprise IT.",

        // General
        lang_switch: "Luuqada",
    },
}

type TranslationKey = keyof typeof translations.en

interface LanguageContextType {
    language: Language
    setLanguage: (lang: Language) => void
    t: (key: TranslationKey) => string
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: React.ReactNode }) {
    const [language, setLanguageState] = useState<Language>("en")

    useEffect(() => {
        const saved = localStorage.getItem("brightcast_lang") as Language
        if (saved === "en" || saved === "so") {
            setLanguageState(saved)
        }
    }, [])

    const setLanguage = (lang: Language) => {
        setLanguageState(lang)
        localStorage.setItem("brightcast_lang", lang)
    }

    const t = (key: TranslationKey): string => {
        return translations[language][key] || translations["en"][key] || key
    }

    return (
        <LanguageContext.Provider value={{ language, setLanguage, t }}>
            {children}
        </LanguageContext.Provider>
    )
}

export function useLanguage() {
    const context = useContext(LanguageContext)
    if (!context) {
        throw new Error("useLanguage must be used within a LanguageProvider")
    }
    return context
}
