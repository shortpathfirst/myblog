import React from "react";
import styles from "./pageHeader.module.css";

type HeaderProps = {
    spanColor?: string;
    children: React.ReactNode;
}

const PageHeader = ({ spanColor, children }: HeaderProps) => {
    return (
        <div className={styles.header}>
            <h1 className={styles.h1Title} style={{ '--span-color': spanColor } as React.CSSProperties}>
                {children}
            </h1>
        </div>
    );
};

export default PageHeader;
