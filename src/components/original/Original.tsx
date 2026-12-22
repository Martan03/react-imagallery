import { useState } from "react";
import styles from "./Original.module.css";
import { OriginalProps } from "./Original.types";

import Arrow from "../../icons/arrow.svg";

const Original: React.FC<OriginalProps> = (props) => {
    const [start, setStart] = useState<number | null>(null);
    const [end, setEnd] = useState<number | null>(null);

    const handleMove = (dist: number) => {
        if (dist > props.swipeDistance) {
            props.next();
        } else if (dist < -props.swipeDistance) {
            props.prev();
        }
    };

    const onTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
        setEnd(null);
        setStart(e.targetTouches[0].clientX);
    };

    const onTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
        setEnd(e.targetTouches[0].clientX);
    };

    const onTouchEnd = () => {
        if (start !== null && end !== null) handleMove(start - end);
    };

    const onMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
        setEnd(null);
        setStart(e.clientX);
    };

    const onMouseUp = (e: React.MouseEvent<HTMLDivElement>) => {
        if (start !== null) handleMove(start - e.clientX);
    };

    const previous =
        props.previous === undefined ? undefined : props.items[props.previous];
    const current = props.items[props.sel];

    return (
        <div className={styles.original}>
            {props.showArrows && (
                <button
                    type="button"
                    aria-label="Previous photo"
                    onClick={props.prev}
                >
                    <Arrow className={styles.leftArrow} />
                </button>
            )}
            <div
                className={styles.viewport}
                onTouchStart={onTouchStart}
                onTouchMove={onTouchMove}
                onTouchEnd={onTouchEnd}
                onMouseDown={onMouseDown}
                onMouseUp={onMouseUp}
            >
                <div
                    key={props.sel}
                    className={
                        previous
                            ? props.direction > 0
                                ? styles.forward
                                : styles.backward
                            : undefined
                    }
                    style={{ animationDuration: props.duration + "ms" }}
                    onAnimationEnd={props.onFinish}
                >
                    {previous && (
                        <img src={previous.original} alt="" draggable={false} />
                    )}
                    <img
                        src={current.original}
                        alt={current.originalAlt ?? "original image"}
                        draggable={false}
                    />
                </div>
            </div>
            {props.showArrows && (
                <button
                    type="button"
                    aria-label="Next photo"
                    onClick={props.next}
                >
                    <Arrow className={styles.rightArrow} />
                </button>
            )}
        </div>
    );
};

export default Original;
