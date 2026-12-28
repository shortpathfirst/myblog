import Image, { type StaticImageData } from "next/image";
import styles from "./backgroundImage.module.css";

const BackgroundImage = ({ src }: { src: string | StaticImageData }) => {
    return (
        <Image
            className={styles.background}
            priority
            fetchPriority="high"
            src={src}
            alt="Abstract background"
        />
    );
};

export default BackgroundImage;
