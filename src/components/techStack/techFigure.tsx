"use client";

import React, { useCallback, useState } from 'react';
import TechModal from './techModal';
import RadialDendrogram from '../d3/RadialDendogram';
import techHierarchy from "@/content/techStack.json";
import { mapToGroupNode } from '@/lib/mapTechToGroupNode';
import Bubbles from '../d3/Bubbles';
import styles from './techStack.module.css'

export type modalData = {
    title: string;
    description: string;
    imageUrl: string;
    progress: number;
}

const bubbleData = mapToGroupNode(techHierarchy);

const TechFigure = () => {

    const [modalDescription, setmodalDescription] = useState<modalData | null>(null);
    const [figureType, setFigureType] = useState<"radial" | "bubble">("radial");
    const [radialPositions, setRadialPositions] = useState(new Map<string, { x: number, y: number }>())
    const figureSize = 950;

    // Open drawer
    const handleOpendrawer = useCallback(({ title, description, imageUrl, progress }: modalData) => {
        setmodalDescription(previous => previous?.title === title
            ? null
            : { title, description, imageUrl, progress });
    }, []);

    const handleCloseModal = useCallback(() => {
        setmodalDescription(null);
    }, []);

    return (
        <div className={styles.techFigure}>

            {
                modalDescription &&
                <TechModal
                    data={modalDescription}
                    handleCloseModal={handleCloseModal} />
            }
            {
                figureType === "radial" &&
                <RadialDendrogram
                    width={figureSize}
                    height={figureSize}
                    setRadialPositions={setRadialPositions}
                    data={techHierarchy}
                    handleNodeClick={handleOpendrawer}
                    onCanvasClick={handleCloseModal} />}
            {
                figureType === "bubble" &&
                <Bubbles
                    width={figureSize}
                    height={figureSize}
                    radialPositions={radialPositions}
                    data={bubbleData}
                    handleNodeClick={handleOpendrawer}
                    onCanvasClick={handleCloseModal} />
            }
            <div className={styles.figureFooter}>
                <button
                    type="button"
                    className={styles.figureSwitch}
                    onClick={() => setFigureType((figure) => figure === "bubble" ? 'radial' : 'bubble')}>
                    <span>{figureType === "bubble" ? 'Radial' : 'Bubble'}</span> Chart
                </button>
                <div className={styles.poweredby}>Build with <span>D3</span></div>
            </div>
        </div>
    );
};

export default TechFigure;
