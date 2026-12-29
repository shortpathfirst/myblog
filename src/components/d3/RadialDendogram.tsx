"use client";

import React, { useEffect, useMemo, useRef } from 'react';
import * as d3 from 'd3';
import { TechStackData } from '@/lib/interfaces';
import { modalData } from '../techStack/techFigure';
import styles from './d3styles.module.css'
import filesvg from '@/assets/file.svg'

type TreeData = TechStackData

type RadialDendogramProps = {
    width?: number;
    height?: number;
    data: TechStackData,
    handleNodeClick: (node: modalData) => void,
    onCanvasClick?: () => void,
    setRadialPositions: React.Dispatch<React.SetStateAction<Map<string, { x: number; y: number }>>>,
}

const MARGIN = 60;
const panOffset = 30;

const degToRad = (deg: number) => (deg * Math.PI) / 180;
const polarToCartesian = (angle: number, radius: number) => {
    const theta = degToRad(angle);
    return {
        x: radius * Math.cos(theta),
        y: radius * Math.sin(theta),
    };
}

const linksGenerator = d3
    .linkRadial<d3.HierarchyPointLink<TreeData>, d3.HierarchyPointNode<TreeData>>()
    .angle((node) => degToRad(node.x))
    .radius((node) => node.y);

const RadialDendrogram = ({ data, handleNodeClick, onCanvasClick, setRadialPositions, width = 950, height = 950 }: RadialDendogramProps) => {

    const svgRef = useRef<SVGSVGElement | null>(null);
    const groupRef = useRef<SVGGElement | null>(null);
    const zoomRef = useRef<d3.ZoomBehavior<SVGSVGElement, unknown> | null>(null);

    useEffect(() => {
        if (!svgRef.current || !groupRef.current)
            return;

        const svg = d3.select(svgRef.current);
        const group = d3.select(groupRef.current);

        const zoomBehavior = d3.zoom<SVGSVGElement, unknown>()
            .scaleExtent([0.8, 5])
            .translateExtent([
                [-width / 2 - panOffset, -height / 2 - panOffset],
                [width + panOffset, height / 2 + panOffset]
            ])
            .on("zoom", (event) => {
                group.attr("transform", event.transform);
            });

        zoomRef.current = zoomBehavior;

        svg.call(zoomBehavior);
        svg.call(
            zoomBehavior.transform,
            d3.zoomIdentity.translate(width / 2, height / 2)
        );

        return () => {
            // Clean up zoom event listener
            svg.on(".zoom", null);
        };
    }, [width, height]);

    const hierarchy = useMemo(() => d3.hierarchy<TreeData>(data), [data]);

    const dendrogram = useMemo(() => {
        const radius = Math.min(width, height) / 2 - MARGIN;
        const dendrogramGenerator = d3.cluster<TreeData>().size([360, radius]);
        return dendrogramGenerator(hierarchy);
    }, [hierarchy, width, height]);

    useEffect(() => {
        if (!dendrogram) return;

        const newRadialPositions = new Map<string, { x: number; y: number }>();

        dendrogram.descendants().forEach(node => {
            const { x, y } = polarToCartesian(node.x - 90, node.y); // subtract 90 to align with top
            newRadialPositions.set(node.data.name, { x, y });
        });

        setRadialPositions(newRadialPositions);
    }, [dendrogram, setRadialPositions]);

    const zoomToNode = (x: number, y: number) => {
        if (!zoomRef.current || !svgRef.current) return;

        const scale = 2;
        // Shift left so the node stays visible next to the details modal
        const focusX = width / 4;   // 25% from the left
        const focusY = height / 2;  // still center vertically

        const transform = d3.zoomIdentity
            .translate(focusX, focusY)
            .scale(scale)
            .translate(-x, -y);

        d3.select(svgRef.current)
            .transition()
            .duration(750)
            .call(zoomRef.current.transform, transform);
    };

    const allEdges = dendrogram.links().map((link, key) => {
        const edgeKey = `${link.source.data.name}-${link.target.data.name}-${key}`;
        // For the very first level, draw straight lines instead of radial links from the root
        if (link.source.depth === 0) {
            return (
                <g
                    key={edgeKey}
                    transform={`rotate(${link.target.x - 90})`}
                >
                    <line
                        x1={0}
                        y1={0}
                        x2={link.target.y}
                        y2={0}
                        stroke="#94a3b8"
                        strokeOpacity={0.65}
                        strokeWidth={1.5}
                    />
                </g>
            );
        }
        return (
            <path
                key={edgeKey}
                fill="none"
                stroke="#94a3b8"
                strokeOpacity={0.65}
                strokeWidth={1.5}
                d={linksGenerator(link) || undefined}
            />
        );
    });

    const allNodes = dendrogram.descendants().map((node, key) => {
        const isChildren = Boolean(node.children);
        const uprightTransform = `rotate(${-node.x + 90}) translate(10,0)`;

        return (
            <g
                key={`${node.depth}-${node.data.name}-${key}`}
                transform={`rotate(${node.x - 90}) translate(${node.y})`}
                style={{ cursor: isChildren ? "default" : "pointer" }}
                onClick={isChildren ? undefined : () => {
                    const { x, y } = polarToCartesian(node.x - 90, node.y); // subtract 90 to align with top
                    zoomToNode(x, y);

                    handleNodeClick({
                        title: node.data.name || "",
                        description: node.data.description || "",
                        imageUrl: node.data.imageUrl || "",
                        progress: node.data.level || 0,
                    });
                }}
            >
                {isChildren ? (
                    <rect
                        x={-80}
                        y={-4}
                        width={180}
                        height={50}
                        rx={20}
                        ry={20}
                        fill="url(#fadeGradient)"
                        transform={uprightTransform}
                    />
                ) : (
                    <image
                        href={node.data.imageUrl || filesvg.src}
                        x={-30}
                        y={-25}
                        width={60}
                        height={60}
                        transform={uprightTransform}
                        preserveAspectRatio="xMidYMid meet"
                    />
                )}

                <text
                    x={0}
                    y={22}
                    transform={uprightTransform}
                    textAnchor="middle"
                    fontSize={isChildren ? 24 : 18}
                    fontWeight={isChildren ? 600 : 500}
                    fill='#1f2937'
                    stroke='#fff'
                    strokeWidth={4}
                    paintOrder='stroke'
                    strokeLinejoin='round'
                    alignmentBaseline="middle"
                    style={{ userSelect: 'none', pointerEvents: 'none' }}
                >
                    {node.data.name}
                </text>
            </g>
        );
    });

    return (
        <svg
            className={styles.imageEffect}
            ref={svgRef}
            role="img"
            aria-label="Interactive radial dendrogram of technology stack"
            width="100%"
            viewBox={`0 0 ${width} ${height}`}
            onClick={(event) => {
                if (event.target === event.currentTarget && !event.defaultPrevented) {
                    onCanvasClick?.();
                }
            }}
        >
            <defs>
                <linearGradient id="fadeGradient" x1="0%" y1="50%" x2="100%" y2="50%">
                    <stop offset="0%" style={{ stopColor: "#dfeaf8", stopOpacity: 0 }} />
                    <stop offset="25%" style={{ stopColor: "#cbd5e1", stopOpacity: 0.45 }} />
                    <stop offset="85%" style={{ stopColor: "#cbd5e1", stopOpacity: 0.45 }} />
                    <stop offset="100%" style={{ stopColor: "#dfeaf8", stopOpacity: 0 }} />
                </linearGradient>
            </defs>
            <g ref={groupRef} transform={`translate(${width / 2}, ${height / 2})`}>
                {allEdges}
                {allNodes}
            </g>
        </svg>
    );
};

export default RadialDendrogram;
