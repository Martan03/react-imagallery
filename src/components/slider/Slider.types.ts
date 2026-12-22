import { ImgGalleryItem } from "../img_gallery/Imagallery.types";

export interface SliderProps {
    items: ImgGalleryItem[];
    sel: number;
    setSel: (index: number) => void;
}
