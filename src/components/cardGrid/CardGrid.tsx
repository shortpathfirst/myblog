import React from 'react';
import styles from './CardGrid.module.css';

type CardGridProps = {
    layout?: 'grid' | 'list';
    className?: string;
    children: React.ReactNode;
};

const CardGrid = ({ layout = 'grid', className, children }: CardGridProps) => {
    const classes = [styles.cardContainer, styles[layout], className].filter(Boolean).join(' ');

    return <div className={classes}>{children}</div>;
};

export default CardGrid;
