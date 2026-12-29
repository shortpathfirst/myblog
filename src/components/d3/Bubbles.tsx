"use client";
import React, { useEffect, useRef } from 'react'
import * as d3 from 'd3'
import { modalData } from '../techStack/techFigure';
import styles from './d3styles.module.css';

export interface GroupNode {
    group?: number;
    groupName?: string;
    name?: string;
    imageUrl?: string;
    description?: string;
    value: number;
    children?: GroupNode[];
}

type D3Node = d3.HierarchyCircularNode<GroupNode> & d3.SimulationNodeDatum;

type BubblesProps = {
    width?: number;
    height?: number;
    data: GroupNode,
    radialPositions: Map<string, {
        x: number;
        y: number;
    }>,
    handleNodeClick: (node: modalData) => void,
    onCanvasClick?: () => void
}

const drag = (simulation: d3.Simulation<D3Node, undefined>) => {
    function dragstarted(event: d3.D3DragEvent<SVGGElement, D3Node, D3Node>, d: D3Node) {
        if (!event.active) simulation.alphaTarget(0.3).restart();
        d.fx = d.x;
        d.fy = d.y;
    }

    function dragged(event: d3.D3DragEvent<SVGGElement, D3Node, D3Node>, d: D3Node) {
        d.fx = event.x;
        d.fy = event.y;
    }

    function dragended(event: d3.D3DragEvent<SVGGElement, D3Node, D3Node>, d: D3Node) {
        if (!event.active) simulation.alphaTarget(0);
        d.fx = null;
        d.fy = null;
    }

    return d3.drag<SVGGElement, D3Node>()
        .on("start", dragstarted)
        .on("drag", dragged)
        .on("end", dragended);
};

function centroid(nodes: D3Node[]) {
    let x = 0;
    let y = 0;
    let z = 0;
    for (const d of nodes) {
        const k = d.r ** 2;
        x += d.x * k;
        y += d.y * k;
        z += k;
    }
    return z === 0 ? { x: 0, y: 0 } : { x: x / z, y: y / z };
}

function getGroupCentroids(nodes: D3Node[]) {
    return d3.groups(nodes, d => d.data.group).map(([group, groupNodes]) => {
        const { x, y } = centroid(groupNodes);
        const groupName = groupNodes[0].data.groupName ?? `Group ${group}`;
        return { group, x, y, groupName };
    });
}

function forceCollide() {
    const alpha = 0.4; // fixed for greater rigidity
    const padding1 = 2; // separation between same-color nodes
    const padding2 = 6; // separation between different-color nodes
    let nodes: D3Node[];
    let maxRadius: number;

    function force() {
        const quadtree = d3.quadtree(nodes, d => d.x, d => d.y);
        for (const d of nodes) {
            const r = d.r + maxRadius;
            const nx1 = d.x - r, ny1 = d.y - r;
            const nx2 = d.x + r, ny2 = d.y + r;
            quadtree.visit((q, x1, y1, x2, y2) => {
                if (!q.length) {
                    let qLeaf = q as d3.QuadtreeLeaf<D3Node> | null;
                    do {
                        if (qLeaf?.data && qLeaf.data !== d) {
                            const minDist = d.r + qLeaf.data.r + (d.data.group === qLeaf.data.data.group ? padding1 : padding2);
                            let x = d.x - qLeaf.data.x;
                            let y = d.y - qLeaf.data.y;
                            let l = Math.hypot(x, y);
                            if (l > 0 && l < minDist) {
                                l = (l - minDist) / l * alpha;
                                d.x -= x *= l;
                                d.y -= y *= l;
                                qLeaf.data.x += x;
                                qLeaf.data.y += y;
                            }
                        }
                        qLeaf = qLeaf?.next ?? null;
                    } while (qLeaf);
                }
                return x1 > nx2 || x2 < nx1 || y1 > ny2 || y2 < ny1;
            });
        }
    }

    force.initialize = (_: D3Node[]) => {
        nodes = _;
        maxRadius = (d3.max(nodes, d => d.r) ?? 0) + Math.max(padding1, padding2);
    };

    return Object.assign(force, { initialize: force.initialize });
}

function forceCluster() {
    const strength = 0.2;
    let nodes: D3Node[];

    function force(alpha: number) {
        const centroids = d3.rollup(nodes, centroid, d => d.data.group);
        const l = alpha * strength;
        for (const d of nodes) {
            const { x: cx, y: cy } = centroids.get(d.data.group)!;
            if (d.vx === undefined || d.vy === undefined) continue;
            d.vx -= (d.x - cx) * l;
            d.vy -= (d.y - cy) * l;
        }
    }

    force.initialize = (_: D3Node[]) => { nodes = _; };

    return force;
}

const Bubbles = ({ data, handleNodeClick, onCanvasClick, radialPositions, width = 950, height = 950 }: BubblesProps) => {
    const svgRef = useRef<SVGSVGElement | null>(null);

    useEffect(() => {
        const svgElement = svgRef.current;
        if (!svgElement) return;

        const color = d3.scaleOrdinal<number, string>(d3.range(10), d3.schemeTableau10);
        const svg = d3.select(svgElement);

        const nodes = d3.pack<GroupNode>()
            .size([width, height])
            .padding(1)(
                d3.hierarchy(data)
                    .sum(d => d.value)
            ).leaves();

        // Initialize each node's x, y from radial chart (if available)
        nodes.forEach(node => {
            const startPos = node.data.name ? radialPositions.get(node.data.name) : undefined;
            if (startPos) {
                node.x = startPos.x + width / 2;
                node.y = startPos.y + height / 2;
            }
        });

        const simulation = d3.forceSimulation(nodes)
            .force("x", d3.forceX(width / 2).strength(0.03))
            .force("y", d3.forceY(height / 2).strength(0.03))
            .force("cluster", forceCluster())
            .force("collide", forceCollide());

        const node = svg.append("g")
            .selectAll<SVGGElement, D3Node>("g")
            .data(nodes)
            .join("g")
            .attr("class", styles.bubbleNode)
            .attr("transform", d => `translate(${d.x},${d.y})`)
            .call(drag(simulation))
            .on('click', (_, { data: nodeData }) => handleNodeClick({
                title: nodeData.name || "No name",
                description: nodeData.description || "",
                imageUrl: nodeData.imageUrl || "",
                progress: nodeData.value || 0
            }));

        const circles = node.append("circle")
            .attr("r", 0)
            .attr("fill", d => color(d.data.group ?? 0))
            .attr("fill-opacity", 0.9)
            .attr("stroke", "#fff")
            .attr("stroke-width", 2);

        const imageRadiusFactor = 0.8;

        node.append("image")
            .attr("xlink:href", d => d.data.imageUrl ?? "")
            .attr("x", d => -d.r * imageRadiusFactor)
            .attr("y", d => -d.r * imageRadiusFactor)
            .attr("width", d => d.r * 2 * imageRadiusFactor)
            .attr("height", d => d.r * 2 * imageRadiusFactor)
            .attr("preserveAspectRatio", "xMidYMid meet")
            .attr("clip-path", "circle()");

        // Animate the rendered circles without mutating d.r used by physics/centroids
        circles.transition()
            .delay((_, i) => (i * 25) % 400)
            .duration(650)
            .ease(d3.easeCubicOut)
            .attr("r", d => d.r);

        const labels = svg.append("g")
            .style("pointer-events", "none")
            .selectAll("text")
            .data(getGroupCentroids(nodes), d => String((d as { group: number | undefined }).group))
            .join("text")
            .attr("x", d => d.x)
            .attr("y", d => d.y)
            .attr("text-anchor", "middle")
            .attr("dy", "0.35em")
            .style("font-size", "22px")
            .style("font-weight", "600")
            .style("fill", "#1f2937")
            .style("user-select", "none")
            .attr("stroke", "#fff")
            .attr("stroke-width", 4)
            .attr("stroke-linejoin", "round")
            .attr("paint-order", "stroke")
            .text(d => d.groupName);

        simulation.on("tick", () => {
            node.attr("transform", d => `translate(${d.x},${d.y})`);

            const updatedCentroids = getGroupCentroids(nodes);
            labels
                .data(updatedCentroids, d => String((d as { group: number | undefined }).group))
                .attr("x", d => d.x)
                .attr("y", d => d.y);
        });

        return () => {
            simulation.stop();
            svg.selectAll("*").interrupt().remove();
        };
    }, [data, handleNodeClick, radialPositions, width, height]);

    return (
        <svg
            ref={svgRef}
            role="img"
            aria-label="Interactive technology stack bubble chart"
            width="100%"
            viewBox={`0 0 ${width} ${height}`}
            onClick={(event) => {
                if (event.target === event.currentTarget && !event.defaultPrevented) {
                    onCanvasClick?.();
                }
            }}
        />
    );
};

export default Bubbles;