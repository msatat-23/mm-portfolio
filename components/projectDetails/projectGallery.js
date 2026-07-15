import Image from "next/image";
import classes from "./projectDetails.module.css";

const ProjectGallery = ({ images, title, text }) => {


    if (!Array.isArray(images) || images.length === 0) return null;



    return (
        <section className={classes.section} aria-labelledby="project-gallery-title">

            <div className={classes.sectionHeading}>
                <p className={classes.sectionKicker}>{text.projectDetails}</p>
                <h2 id="project-gallery-title">{text.projectGallery}</h2>
            </div>

            <div className={classes.gallery}>
                {
                    images.map((image, index) => (
                        <figure className={classes.galleryItem} key={image}>
                            <Image
                                className={classes.galleryImage}
                                src={image}
                                alt={text.imageAlt(title, index + 1)}
                                fill
                                sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
                            />
                        </figure>))
                }
            </div>

        </section>
    );
};

export default ProjectGallery;
