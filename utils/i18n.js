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
            herotext: "Hi, I'm <span>Muhammad Msatat</span><br />Front-End React Developer<br />Creating fast, responsive, and delightful web applications.",
            livePreview: "Live Preview",
            projectsOverview: "A selection of projects I've worked on",
            techstackOverview: "Tools and technologies I use to build modern web applications",
            livePreviewNotAvailable: "Live Preview Not Available",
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
            myjourneydesc: "My journey into web development started during my studies in Informatics Engineering, where I built a strong foundation in programming and problem-solving. To specialize further in frontend development, I completed an ITE certificate in web development, which strengthened my practical knowledge of modern web technologies. After that, I focused on building real-world projects using React and modern tools, working on structured applications with reusable components, multilingual support, and interactive user experiences. Currently, I continue improving my skills by developing larger applications and focusing on writing clean, scalable, and maintainable code."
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
            herotext: "مرحبا، أنا <span>محمد مستت</span><br/> مطور Front-End باستخدام React<br/> أقوم بإنشاء تطبيقات ويب سريعة، متجاوبة، وممتعة.",
            livePreview: "معاينة مباشرة",
            projectsOverview: "مجموعة من المشاريع التي عملت عليها",
            techstackOverview: "الأدوات والتقنيات التي أستخدمها لبناء تطبيقات ويب حديثة.",
            livePreviewNotAvailable: "المعاينة المباشرة غير متوفرة",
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
            myjourneydesc: "بدأت رحلتي في مجال تطوير البرمجيات خلال دراستي في كلية الهندسة المعلوماتية، حيث اكتسبت أساساً قوياً في البرمجة ومهارات حل المشكلات. ولتطوير تخصصي في مجال تطوير الواجهات الأمامية حصلت على شهادة ITE في تطوير الويب، مما ساعدني على تعزيز مهاراتي العملية في تقنيات الويب الحديثة. بعد ذلك ركزت على بناء مشاريع تطبيقية حقيقية باستخدام React وأدوات حديثة، مع تطوير تطبيقات تعتمد على مكونات قابلة لإعادة الاستخدام ودعم تعدد اللغات وتحسين تجربة المستخدم. أعمل حالياً على تطوير مهاراتي من خلال بناء تطبيقات أكبر والتركيز على كتابة كود منظم وقابل للتوسع وسهل الصيانة."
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