"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import classes from "./imageLightbox.module.css";

const SWIPE_THRESHOLD = 50;

const Chevron = ({ direction }) => (
    <svg
        className={classes.icon}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true">
        <path d={direction === "left" ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"} />
    </svg>
);

const ImageLightbox = (
    {
        images = [],
        index,
        title,
        text,
        isRtl = false,
        onChange,
        onClose
    }) => {

    const dialogRef = useRef(null);
    const thumbsRef = useRef(null);
    const pointerStart = useRef(null);

    const isOpen = index !== null && index !== undefined;
    const total = images.length;
    const hasMany = total > 1;


    // Open and close the native dialog (focus trap, Esc key and inert background come with it)
    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;

        if (isOpen && !dialog.open) dialog.showModal();
        if (!isOpen && dialog.open) dialog.close();
    }, [isOpen]);


    // Lock the page scroll while the viewer is open, without shifting the layout
    useEffect(() => {
        if (!isOpen) return;

        const { overflow, paddingRight } = document.body.style;
        const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;

        document.body.style.overflow = "hidden";
        if (scrollbarWidth > 0) document.body.style.paddingRight = `${scrollbarWidth}px`;

        return () => {
            document.body.style.overflow = overflow;
            document.body.style.paddingRight = paddingRight;
        };
    }, [isOpen]);


    // Keep the active thumbnail visible
    useEffect(() => {
        if (!isOpen || !hasMany) return;

        const active = thumbsRef.current?.querySelector("[aria-current='true']");
        active?.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
    }, [index, isOpen, hasMany]);


    const goTo = (next) => onChange((next + total) % total);

    const handleKeyDown = (event) => {
        if (!hasMany) return;

        const forward = isRtl ? "ArrowLeft" : "ArrowRight";
        const backward = isRtl ? "ArrowRight" : "ArrowLeft";

        if (event.key === forward) {
            event.preventDefault();
            goTo(index + 1);
        } else if (event.key === backward) {
            event.preventDefault();
            goTo(index - 1);
        } else if (event.key === "Home") {
            event.preventDefault();
            goTo(0);
        } else if (event.key === "End") {
            event.preventDefault();
            goTo(total - 1);
        }
    };

    const handlePointerDown = (event) => {
        if (event.pointerType === "mouse") return;
        pointerStart.current = { x: event.clientX, y: event.clientY };
    };

    const handlePointerUp = (event) => {
        const start = pointerStart.current;
        pointerStart.current = null;
        if (!start || !hasMany) return;

        const deltaX = event.clientX - start.x;
        const deltaY = event.clientY - start.y;

        if (Math.abs(deltaX) < SWIPE_THRESHOLD || Math.abs(deltaX) < Math.abs(deltaY)) return;

        // Swiping toward the start edge reveals the next image
        const towardStart = isRtl ? deltaX > 0 : deltaX < 0;
        goTo(index + (towardStart ? 1 : -1));
    };

    // Clicking any empty space around the image closes the viewer; clicking the image or a control does not
    const handleDialogClick = (event) => {
        if (!event.target.closest("button, img, p")) onClose();
    };

    // The image fills the whole stage, so letterbox areas are clicks on the image element itself
    const handleStageClick = (event) => {
        const target = event.target;

        if (!(target instanceof HTMLImageElement) || !target.naturalWidth) return;

        const box = target.getBoundingClientRect();
        const scale = Math.min(box.width / target.naturalWidth, box.height / target.naturalHeight);
        const width = target.naturalWidth * scale;
        const height = target.naturalHeight * scale;
        const left = box.left + (box.width - width) / 2;
        const top = box.top + (box.height - height) / 2;

        const inside =
            event.clientX >= left && event.clientX <= left + width &&
            event.clientY >= top && event.clientY <= top + height;

        if (!inside) onClose();
    };

    if (total === 0) return null;

    return (
        <dialog
            ref={dialogRef}
            className={classes.dialog}
            aria-label={text.imageViewer}
            onKeyDown={handleKeyDown}
            onClick={handleDialogClick}
            onClose={onClose}>

            {
                isOpen &&
                <>
                    <div className={classes.header}>
                        <p className={classes.caption}>
                            <span className={classes.title}>{title}</span>
                            <span className={classes.counter} dir="ltr" aria-live="polite">
                                {text.imageCounter(index + 1, total)}
                            </span>
                        </p>
                        <button
                            type="button"
                            className={classes.closeButton}
                            onClick={onClose}
                            aria-label={text.closeViewer}>
                            <svg
                                className={classes.icon}
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2.5"
                                strokeLinecap="round"
                                aria-hidden="true">
                                <path d="M6 6l12 12M18 6L6 18" />
                            </svg>
                        </button>
                    </div>

                    <div
                        className={classes.stage}
                        onClick={handleStageClick}
                        onPointerDown={handlePointerDown}
                        onPointerUp={handlePointerUp}
                        onPointerCancel={() => { pointerStart.current = null; }}>

                        <Image
                            key={images[index]}
                            className={classes.image}
                            src={images[index]}
                            alt={text.imageAlt(title, index + 1)}
                            fill
                            priority
                            quality={90}
                            sizes="100vw"
                            draggable={false} />

                        {
                            hasMany &&
                            <>
                                <button
                                    type="button"
                                    className={`${classes.navButton} ${classes.prev}`}
                                    onClick={() => goTo(index - 1)}
                                    aria-label={text.previousImage}>
                                    <Chevron direction={isRtl ? "right" : "left"} />
                                </button>
                                <button
                                    type="button"
                                    className={`${classes.navButton} ${classes.next}`}
                                    onClick={() => goTo(index + 1)}
                                    aria-label={text.nextImage}>
                                    <Chevron direction={isRtl ? "left" : "right"} />
                                </button>
                            </>
                        }
                    </div>

                    {
                        hasMany &&
                        <div className={classes.thumbs} ref={thumbsRef} role="group" aria-label={text.thumbnails}>
                            {
                                images.map((image, imageIndex) => (
                                    <button
                                        type="button"
                                        className={classes.thumb}
                                        key={image}
                                        onClick={() => onChange(imageIndex)}
                                        aria-label={text.goToImage(imageIndex + 1)}
                                        aria-current={imageIndex === index ? "true" : undefined}>
                                        <Image
                                            className={classes.thumbImage}
                                            src={image}
                                            alt=""
                                            fill
                                            sizes="96px" />
                                    </button>))
                            }
                        </div>
                    }
                </>
            }

        </dialog>
    );
};

export default ImageLightbox;
