"use client";
import MyJourney from "@/components/aboutComponents/myJourney";
import classes from "./page.module.css";
import ShortIntro from "@/components/aboutComponents/shortInto";
import ScrollToTop from "@/components/scrollToTop/scrollToTop";
import { useEffect } from "react";
import { useActiveSection } from "@/contexts/active-context/useActiveSection";



const About = () => {

    const { setActive } = useActiveSection();

    useEffect(() => {
        setActive("about");
    }, []);

    return <div className={classes.page}>
        <ScrollToTop />
        <ShortIntro />
        <MyJourney />
    </div>

};
export default About;