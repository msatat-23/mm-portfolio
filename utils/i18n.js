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
            herotext: "<br />Front-End React Developer<br />Creating fast, responsive, and delightful web applications.",
            livePreview: "Live Preview",
            viewDetails: "View Details",
            projectsOverview: "A selection of projects I've worked on",
            techstackOverview: "Tools and technologies I use to build modern web applications",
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
            shortintrodesc: "I’m a Frontend Developer focused on building responsive and interactive web applications using React and modern web technologies. I enjoy creating clean, scalable components and improving user experience through thoughtful UI structure, animations, and multilingual support. Currently, I’m expanding my skills by working on real-world projects and improving application architecture and performance.",
            myjourneydesc: "My journey into web development started during my studies in Informatics Engineering, where I built a strong foundation in programming and problem-solving. To specialize further in frontend development, I completed an ITE certificate in web development, which strengthened my practical knowledge of modern web technologies. After that, I focused on building real-world projects using React and modern tools, working on structured applications with reusable components, multilingual support, and interactive user experiences. Currently, I continue improving my skills by developing larger applications and focusing on writing clean, scalable, and maintainable code.",
            ibuilddesc: "I build responsive and interactive web applications using React and modern frontend technologies. My focus is on creating clean, reusable components and structured user interfaces that are easy to scale and maintain.",
            skillfront: "Frontend Development",
            skillreact: "React Ecosystem",
            skillui: "UI & Interaction",
            skilldev: "Development Practices",
            skilltools: "Tools",
            howiworkdesc: "I approach frontend development by focusing on building clean, reusable, and scalable component-based architectures. I structure applications carefully to keep the code maintainable and easy to extend as projects grow. When working with data, I follow modern patterns for API integration and state management using tools like React Query and structured form handling techniques. I also pay close attention to user experience by creating responsive layouts, supporting multilingual interfaces, and implementing features such as dark and light mode with smooth interactions.",
            diffdesc: "What makes me different as a frontend developer is my combination of a strong engineering background and a practical project-based learning approach. I focus on building structured and scalable applications rather than isolated components, with attention to clean architecture and maintainable code. I also place strong emphasis on user experience by implementing multilingual interfaces, theme customization such as dark and light modes, and smooth interactive behaviors. Additionally, I continuously improve my skills by working on real-world projects that simulate production-level application structures.",
            goalsdesc: "Currently, I’m focused on improving my frontend architecture skills and building more scalable React and Next.js applications that reflect real-world production structures. I’m also working on strengthening my knowledge of performance optimization and accessibility to create better user-focused interfaces. In addition, I continue expanding my backend fundamentals using Node.js and PostgreSQL to better understand full-stack application workflows.",
            contactctadesc: "I’m always open to opportunities to collaborate on modern web applications and contribute to meaningful projects. If you’d like to work together or discuss a potential opportunity, feel free to contact me:",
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
            herotext: "<br/>مطور واجهات أمامية باستخدام React<br/>أصمم وأبني تطبيقات ويب حديثة، سريعة، ومتجاوبة بتجربة استخدام احترافية.",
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
            shortintrodesc: "أنا مطور واجهات أمامية أركز على بناء تطبيقات ويب تفاعلية ومتجاوبة باستخدام React وتقنيات الويب الحديثة. أهتم ببناء مكونات قابلة لإعادة الاستخدام وتصميم واجهات منظمة مع تحسين تجربة المستخدم من خلال دعم تعدد اللغات والوضعين الليلي والنهاري. أعمل حالياً على تطوير مهاراتي من خلال بناء مشاريع تطبيقية حقيقية وتحسين بنية التطبيقات وأدائها.",
            myjourneydesc: "بدأت رحلتي في مجال تطوير البرمجيات خلال دراستي في كلية الهندسة المعلوماتية، حيث اكتسبت أساساً قوياً في البرمجة ومهارات حل المشكلات. ولتطوير تخصصي في مجال تطوير الواجهات الأمامية حصلت على شهادة ITE في تطوير الويب، مما ساعدني على تعزيز مهاراتي العملية في تقنيات الويب الحديثة. بعد ذلك ركزت على بناء مشاريع تطبيقية حقيقية باستخدام React وأدوات حديثة، مع تطوير تطبيقات تعتمد على مكونات قابلة لإعادة الاستخدام ودعم تعدد اللغات وتحسين تجربة المستخدم. أعمل حالياً على تطوير مهاراتي من خلال بناء تطبيقات أكبر والتركيز على كتابة كود منظم وقابل للتوسع وسهل الصيانة.",
            ibuilddesc: "أعمل على تطوير تطبيقات ويب تفاعلية ومتجاوبة باستخدام React وتقنيات الويب الحديثة. أركز على بناء مكونات قابلة لإعادة الاستخدام وتصميم واجهات مستخدم منظمة وقابلة للتوسع وسهلة الصيانة.",
            skillfront: "تطوير الواجهة الأمامية",
            skillreact: "أدوات React",
            skillui: "واجهات المستخدم والتفاعل",
            skilldev: "ممارسات التطوير",
            skilltools: "الأدوات",
            howiworkdesc: "أتعامل مع تطوير الواجهات الأمامية من خلال التركيز على بناء مكونات قابلة لإعادة الاستخدام تعتمد على بنية منظمة وقابلة للتوسع. أحرص على تنظيم هيكلية المشروع بطريقة تسهل صيانته وتطويره مع زيادة حجم التطبيق. عند التعامل مع البيانات أستخدم أساليب حديثة لربط التطبيقات مع واجهات البرمجة وإدارة الحالة باستخدام أدوات مثل React Query وتقنيات متقدمة لإدارة النماذج.كما أهتم بتحسين تجربة المستخدم من خلال تصميم واجهات متجاوبة ودعم تعدد اللغات وتوفير الوضعين الليلي والنهاري مع إضافة حركات تفاعلية سلسة.",
            diffdesc: "ما يميزني كمطور واجهات أمامية هو الجمع بين خلفية هندسية قوية ومنهجية تعلم تعتمد على بناء مشاريع تطبيقية حقيقية. أركز على تطوير تطبيقات منظمة وقابلة للتوسع بدلاً من بناء مكونات منفصلة فقط، مع الاهتمام بكتابة كود نظيف وسهل الصيانة. كما أهتم بشكل كبير بتحسين تجربة المستخدم من خلال دعم تعدد اللغات وتوفير الوضعين الليلي والنهاري وإضافة تفاعلات سلسة داخل الواجهة. وأحرص بشكل مستمر على تطوير مهاراتي من خلال العمل على مشاريع تحاكي بيئة التطبيقات الحقيقية.",
            goalsdesc: "أركز حالياً على تطوير مهاراتي في بناء تطبيقات Frontend تعتمد على بنية منظمة وقابلة للتوسع باستخدام React و Next.js بما يشبه بيئة التطبيقات الحقيقية. كما أعمل على تحسين فهمي لأساليب تحسين الأداء وإمكانية الوصول من أجل تقديم تجربة مستخدم أفضل. بالإضافة إلى ذلك أواصل تطوير معرفتي بأساسيات الـ Backend باستخدام Node.js و PostgreSQL لفهم آلية عمل التطبيقات بشكل متكامل.",
            contactctadesc: "أنا منفتح على فرص التعاون والمساهمة في بناء تطبيقات ويب حديثة والعمل على مشاريع ذات قيمة حقيقية. إذا كنت مهتماً بالتعاون أو مناقشة فرصة عمل محتملة يمكنك التواصل معي عبر",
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