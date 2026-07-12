import WhatsappIcon from "@/icons/whatsapp";
import classes from "./whatsappLink.module.css";





const WhatsappLink = () => {


    return <a
        href="https://wa.me/963940349764?text=Hello%20Muhammad%2C%20I%20saw%20your%20portfolio%20and%20I%20would%20like%20to%20contact%20you."
        target="_blank"
        rel="noopener noreferrer"
        dir="ltr"
        className={classes.whatsAppLink}>
        WhatsApp
        <WhatsappIcon />
    </a>

};
export default WhatsappLink;