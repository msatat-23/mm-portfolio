import Image from "next/image";
import classes from "./projectDetails.module.css";

const ProjectGallery = ({ images, title, text, onImageClick }) => {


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
                            <button
                                type="button"
                                className={classes.imageButton}
                                onClick={() => onImageClick(index)}
                                aria-haspopup="dialog"
                                aria-label={text.openImage(index + 1, images.length)}>
                                <span className={classes.expandIcon} aria-hidden="true">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7" />
                                    </svg>
                                </span>
                            </button>
                        </figure>))
                }
            </div>

        </section>
    );
};

export default ProjectGallery;
