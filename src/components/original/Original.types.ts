import { ImgGalleryItem } from "../img_gallery/Imagallery.types";

export interface OriginalProps {
    items: ImgGalleryItem[];
    sel: number;
    previous?: number;
    direction: number;
    duration: number;
    onFinish: () => void;
    showArrows: boolean;
    swipeDistance: number;
    next: () => void;
    prev: () => void;
}
