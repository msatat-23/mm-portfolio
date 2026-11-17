import { setRequestLocale } from "next-intl/server";
import classes from "./page.module.css";
import ShortIntro from "@/components/aboutComponents/shortInto";
import MyJourney from "@/components/aboutComponents/myJourney";
import WhatIBuild from "@/components/aboutComponents/ibuild";
import CoreSkills from "@/components/aboutComponents/coreSkills";
import HowIWork from "@/components/aboutComponents/howIWork";
import WhatMakesMeDifferent from "@/components/aboutComponents/whatMakesMeDifferent";
import ContactCTA from "@/components/aboutComponents/contactCTA";
import ScrollToTop from "@/components/scrollToTop/scrollToTop";

export const dynamic = "force-static";

export default async function About({ params }) {

    const { locale } = await params;
    setRequestLocale(locale);

    return (
        <div className={classes.page}>
            <ScrollToTop />
            <ShortIntro />
            <MyJourney />
            <WhatIBuild />
            <CoreSkills />
            <HowIWork />
            <WhatMakesMeDifferent />
            <ContactCTA />
        </div>
    );
}