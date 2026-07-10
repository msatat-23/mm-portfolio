"use client";
import MyJourney from "@/components/aboutComponents/myJourney";
import classes from "./page.module.css";
import ShortIntro from "@/components/aboutComponents/shortInto";
import ScrollToTop from "@/components/scrollToTop/scrollToTop";
import { useEffect } from "react";
import { useActiveSection } from "@/contexts/active-context/useActiveSection";
import WhatIBuild from "@/components/aboutComponents/ibuild";
import CoreSkills from "@/components/aboutComponents/coreSkills";
import HowIWork from "@/components/aboutComponents/howIWork";
import WhatMakesMeDifferent from "@/components/aboutComponents/whatMakesMeDifferent";
import ContactCTA from "@/components/aboutComponents/contactCTA";



const About = () => {

    const { setActive } = useActiveSection();

    useEffect(() => {
        setActive("about");
    }, [setActive]);

    return <div className={classes.page}>
        <ScrollToTop />
        <ShortIntro />
        <MyJourney />
        <WhatIBuild />
        <CoreSkills />
        <HowIWork />
        <WhatMakesMeDifferent />
        <ContactCTA />
    </div>

};
export default About;