import styles from "./Controls.module.css";
import { OverviewProps } from "./Controls.types";

import Fullscreen from "../../icons/fullscreen.svg";
import Grid from "../../icons/grid.svg";
import Close from "../../icons/close.svg";
import Play from "../../icons/play.svg";
import Pause from "../../icons/pause.svg";

const Controls: React.FC<OverviewProps> = (props) => {
    return (
        <div className={styles.overview}>
            <div>
                <button
                    type="button"
                    aria-label="Toggle fullscreen"
                    onClick={props.onFScreen}
                >
                    <Fullscreen />
                </button>
                <button
                    type="button"
                    aria-label="Toggle thumbnails"
                    onClick={props.toggleThumb}
                >
                    <Grid />
                </button>
            </div>
            <div>
                <button
                    type="button"
                    onClick={props.togglePlaying}
                    aria-label={
                        props.playing ? "Pause slideshow" : "Play slideshow"
                    }
                >
                    {props.playing ? <Pause /> : <Play />}
                </button>
                <p>
                    {props.sel + 1}/{props.total}
                </p>
            </div>
            <div className={styles.right}>
                <button
                    type="button"
                    aria-label="Close gallery"
                    onClick={props.onClose}
                >
                    <Close />
                </button>
            </div>
        </div>
    );
};

export default Controls;
