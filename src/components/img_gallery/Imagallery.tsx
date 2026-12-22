import React, { useEffect, useRef, useState } from "react";
import styles from "./Imagallery.module.css";
import { ImgGalleryProps } from "./Imagallery.types";
import Slider from "../slider/Slider";
import Controls from "../controls/Controls";
import Original from "../original/Original";

const ImgGallery: React.FC<ImgGalleryProps> = (props) => {
    const count = props.items.length;
    const [slide, setSlide] = useState<{
        index: number;
        previous?: number;
        direction: number;
    }>({ index: props.selected ?? 0, direction: 1 });
    const sel = Math.max(0, Math.min(slide.index, count - 1));
    const duration = Math.max(0, props.slideDuration ?? 350);

    const [playing, setPlaying] = useState(props.autoPlay ?? false);
    const [showThumb, setShowThumb] = useState(props.showThumbnails ?? true);
    const galleryRef = useRef<HTMLDivElement>(null);

    const select = (index: number, direction = Math.sign(index - sel)) => {
        if (index === sel || count < 2) return;
        const animate =
            duration > 0 &&
            !window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
        setSlide({ index, direction, previous: animate ? sel : undefined });
    };

    const move = (direction: number) => {
        const index = sel + direction;
        if (
            count < 2 ||
            (props.infinite === false && (index < 0 || index >= count))
        ) {
            setPlaying(false);
            return;
        }
        select((index + count) % count, direction);
    };

    useEffect(() => {
        if (!playing) return;
        const timer = setTimeout(() => move(1), props.slideInterval ?? 3000);
        return () => clearTimeout(timer);
    }, [playing, sel, count, props.infinite, props.slideInterval, duration]);

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "ArrowRight") {
                move(1);
            } else if (e.key === "ArrowLeft") {
                move(-1);
            } else if (e.key === " ") {
                setPlaying((prev) => !prev);
            }
        };

        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    });

    const fullscreen = () => {
        if (!galleryRef.current) return;

        if (document.fullscreenElement) {
            document.exitFullscreen();
        } else {
            galleryRef.current.requestFullscreen();
        }
    };

    if (!count) return null;

    return (
        <div className={styles.imgGallery} ref={galleryRef}>
            {(props.showControls ?? true) ? (
                <Controls
                    sel={sel}
                    total={props.items.length ?? 0}
                    playing={playing}
                    togglePlaying={() => setPlaying((prev) => !prev)}
                    toggleThumb={() => setShowThumb((prev) => !prev)}
                    onFScreen={fullscreen}
                    onClose={props.onClose ?? (() => {})}
                />
            ) : (
                ""
            )}
            <Original
                items={props.items}
                sel={sel}
                showArrows={props.showArrows ?? true}
                swipeDistance={props.swipeDistance ?? 30}
                previous={slide.previous}
                direction={slide.direction}
                duration={duration}
                onFinish={() =>
                    setSlide((current) =>
                        current === slide
                            ? { ...current, previous: undefined }
                            : current,
                    )
                }
                next={() => move(1)}
                prev={() => move(-1)}
            />
            {showThumb && (
                <Slider items={props.items} sel={sel} setSel={select} />
            )}
        </div>
    );
};

export default ImgGallery;
