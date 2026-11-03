"use client";
import i18n from "i18next";
import { initReactI18next } from "react-i18next";

// the translations
// (tip move them in a JSON file and import them,
// or even better, manage them separated from your code: https://react.i18next.com/guides/multiple-translation-files)
const resources = {
    en: {
        translation: {
            welcomeMessage: "Welcome to React and react-i18next",
            home: "Home",
            about: "About",
            techstack: "Tech Stack",
            projects: "Projects",
            contact: "Contact",
            heroHi: "Hi, I'm ",
            heroName: "Muhammad Msatat",
            herotext: "<br />Full Stack Engineer<br />Building complete web platforms with React, Next.js and NestJS, from the database to the dashboard.",
            livePreview: "Live Preview",
            viewDetails: "View Details",
            projectsOverview: "Platforms and applications I’ve built",
            techstackOverview: "The tools I use to build complete platforms, from database to interface",
            livePreviewNotAvailable: "Not Available Yet",
            details: "view details",
            theme: "Theme",
            lang: "Language",
            shortintro: "Short Introduction",
            myjourney: "My journey into development",
            ibuild: "What I build",
            coreskills: "Core skills",
            howiwork: "How I work",
            diff: "What makes me different",
            goals: "Current learning goals",
            contactcta: "Contact CTA",
            shortintrodesc: "I’m a Full Stack Engineer who builds complete web platforms with TypeScript, React, Next.js and NestJS, from PostgreSQL schemas and REST APIs to admin dashboards and customer-facing sites. At NMO LLC I work alongside designers and frontend, backend and Flutter developers on client platforms that involve payments, bookings, wallets, role-based access and bilingual Arabic/English interfaces.",
            myjourneydesc: "I hold a Bachelor’s degree in Information Technology Engineering from the University of Aleppo (2025). I started in frontend development at Teknova, building React and Next.js interfaces with API integration, state management and reusable components. In April 2026 I joined NMO LLC as a Full Stack Engineer, where I design databases, build APIs, integrate payment providers and deliver admin dashboards for client platforms.",
            ibuilddesc: "I build complete platforms: NestJS APIs on PostgreSQL and Prisma, admin dashboards, and customer-facing web apps. My work includes payment and billing integrations (Stripe, PayPal), wallet and booking logic that stays correct under concurrent requests, role-based access control, file management, real-time notifications and bilingual Arabic/English interfaces.",
            skillfront: "Frontend Development",
            skillreact: "React Ecosystem",
            skillui: "UI & Interaction",
            skilldev: "Development Practices",
            skilltools: "Tools",
            howiworkdesc: "I keep business rules on the server and make them hold under pressure: database transactions and row locking for bookings, wallets and download quotas, validated input, and permission checks on every route. On the frontend I use TypeScript, React Query and typed forms so the interface reflects what the API actually allows. I write automated tests where the risk is highest, and I use AI coding tools such as Cursor, Codex and Claude Code to move faster while reviewing what they produce.",
            diffdesc: "I can own a feature from the database to the screen. Because I’ve worked on both sides of the same products, my APIs are designed for the people who consume them and my interfaces respect the rules the backend enforces. I also build for Arabic and English from the start, including RTL layouts.",
            goalsdesc: "Currently, I’m focused on improving my full-stack architecture skills and building more scalable React, Next.js and NestJS applications that reflect real-world production structures.",
            contactctadesc: "I’m open to remote roles worldwide and on-site roles in Aleppo. If you’d like to work together or talk about an opportunity, contact me:",
            email: "Email",
            phonecombo: "Phone / Whatsapp / Telegram",
            linkedin: "LinkedIn",
            github: "GitHub",
            downloadcv: "Download CV",
            repoavailable: "GitHub repository for each project available upon request",
            contactSectionText: "If you have a project idea, freelance opportunity, or just want to connect, feel free to send me a message.",
            directContact: "Direct Contact",
            name: "Name",
            yourName: "Your name",
            email: "Email",
            yourEmail: "Your email",
            message: "Message",
            yourMessage: "Write your message here...",
            sendMessage: "Send Message",
            contactMe: "Contact Me",
            messageSentSuccess: "Your message has been sent successfully.",
            messageSentError: "Something went wrong. Please try again.",
            sendingMessage: "Sending..."
        }
    },
    ar: {
        translation: {
            welcomeMessage: "مرحباً بك في React و react-i18next",
            home: "الرئيسية",
            about: "من أنا",
            techstack: "التقنيات",
            projects: "المشاريع",
            contact: "تواصل معي",
            heroHi: "مرحبًا، أنا ",
            heroName: "محمد مستت",
            herotext: "<br/>مهندس Full Stack<br/>أبني منصات ويب متكاملة باستخدام React وNext.js وNestJS، من قاعدة البيانات إلى لوحة التحكم.",
            livePreview: "معاينة مباشرة",
            viewDetails: "عرض التفاصيل",
            projectsOverview: "مجموعة من المشاريع التي عملت عليها",
            techstackOverview: "الأدوات والتقنيات التي أستخدمها لبناء تطبيقات ويب حديثة.",
            livePreviewNotAvailable: "المعاينة المباشرة غير متوفرة بعد",
            details: "عرض التفاصيل",
            theme: "المظهر",
            lang: "اللغة",
            shortintro: "نبذة مختصرة عني",
            myjourney: "رحلتي في تعلم البرمجة",
            ibuild: "ما الذي أقوم ببنائه",
            coreskills: "مهاراتي الأساسية",
            howiwork: "طريقة عملي في تطوير المشاريع",
            diff: "ما الذي يميزني كمطور",
            goals: "ما أعمل على تطويره حالياً",
            contactcta: "دعوة للتواصل معي",
            shortintrodesc: "أنا مهندس Full Stack أبني منصات ويب متكاملة باستخدام TypeScript وReact وNext.js وNestJS، بدءاً من مخططات PostgreSQL وواجهات REST وصولاً إلى لوحات التحكم والمواقع الموجهة للعملاء. في شركة NMO أعمل مع فريق من المصممين ومطوري الواجهات الأمامية والخلفية وFlutter على منصات لعملاء تتضمن المدفوعات والحجوزات والمحافظ والصلاحيات وواجهات ثنائية اللغة بالعربية والإنجليزية.",
            myjourneydesc: "حاصل على بكالوريوس في هندسة تقانة المعلومات من جامعة حلب (2025). بدأت بتطوير الواجهات الأمامية في شركة Teknova، حيث بنيت واجهات React وNext.js مع ربطها بواجهات API وإدارة الحالة وبناء مكونات قابلة لإعادة الاستخدام. في أبريل 2026 انضممت إلى شركة NMO كمهندس Full Stack، وأقوم فيها بتصميم قواعد البيانات وبناء واجهات API وتكامل بوابات الدفع وتسليم لوحات التحكم لمنصات العملاء.",
            ibuilddesc: "أبني منصات متكاملة: واجهات NestJS مع PostgreSQL وPrisma، ولوحات تحكم إدارية، وتطبيقات ويب موجهة للعملاء. تشمل أعمالي تكامل الدفع والفوترة (Stripe وPayPal)، ومنطق المحافظ والحجوزات الذي يبقى صحيحاً مع الطلبات المتزامنة، وإدارة الصلاحيات حسب الأدوار، وإدارة الملفات، والإشعارات الفورية، وواجهات ثنائية اللغة بالعربية والإنجليزية.",
            skillfront: "تطوير الواجهة الأمامية",
            skillreact: "أدوات React",
            skillui: "واجهات المستخدم والتفاعل",
            skilldev: "ممارسات التطوير",
            skilltools: "الأدوات",
            howiworkdesc: "أضع قواعد العمل على الخادم وأتأكد من صمودها تحت الضغط: معاملات قاعدة البيانات وقفل الصفوف للحجوزات والمحافظ وحصص التنزيل، والتحقق من المدخلات، وفحص الصلاحيات في كل مسار. وفي الواجهة الأمامية أستخدم TypeScript وReact Query ونماذج مضبوطة الأنواع لتعكس الواجهة ما تسمح به الـAPI فعلاً. أكتب اختبارات آلية حيث تكون المخاطر أعلى، وأستخدم أدوات البرمجة بالذكاء الاصطناعي مثل Cursor وCodex وClaude Code لأنجز أسرع مع مراجعة ما تنتجه.",
            diffdesc: "أستطيع تنفيذ الميزة كاملة من قاعدة البيانات إلى الشاشة. ولأنني عملت على طرفي المنتج نفسه، تأتي واجهات API التي أصممها ملائمة لمن يستهلكها، وتحترم واجهاتي القواعد التي يفرضها الخادم. كما أبني الواجهات للعربية والإنجليزية منذ البداية، بما في ذلك التخطيط من اليمين إلى اليسار.",
            goalsdesc: "أركز حالياً على تطوير مهاراتي في بناء تطبيقات Full-Stack تعتمد على بنية منظمة وقابلة للتوسع باستخدام React و Next.js و NestJS .",
            contactctadesc: "أنا منفتح على فرص العمل عن بعد حول العالم وعلى الوظائف في حلب. إذا رغبت في التعاون أو مناقشة فرصة، يمكنك التواصل معي عبر",
            email: "البريد الإلكتروني",
            phonecombo: "الهاتف / واتساب / تيليغرام",
            linkedin: "LinkedIn",
            github: "GitHub",
            downloadcv: "تحميل السيرة الذاتية",
            repoavailable: "مستودع GitHub لكل مشروع متاح عند الطلب",
            contactSectionText: "إذا كان لديك فكرة مشروع أو فرصة عمل حر أو ترغب فقط في التواصل، فلا تتردد في إرسال رسالة.",
            directContact: "تواصل مباشر",
            name: "الاسم",
            yourName: "اسمك",
            email: "البريد الإلكتروني",
            yourEmail: "بريدك الإلكتروني",
            message: "الرسالة",
            yourMessage: "اكتب رسالتك هنا...",
            sendMessage: "إرسال الرسالة",
            contactMe: "تواصل معي",
            messageSentSuccess: "تم إرسال رسالتك بنجاح.",
            messageSentError: "حدث خطأ ما. حاول مرة أخرى.",
            sendingMessage: "جارٍ الإرسال..."
        }
    }
};

i18n
    .use(initReactI18next) // passes i18n down to react-i18next
    .init({
        resources,
        fallbackLng: "en",
        lng: "en", // language to use, more information here: https://www.i18next.com/overview/configuration-options#languages-namespaces-resources
        // you can use the i18n.changeLanguage function to change the language manually: https://www.i18next.com/overview/api#changelanguage
        // if you're using a language detector, do not define the lng option

        interpolation: {
            escapeValue: false // react already safes from xss
        },
        react: { useSuspense: true }
    });

export default i18n;