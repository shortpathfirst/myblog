
import React, { CSSProperties } from 'react'
import styles from './blogpostcard.module.css'
import Image, { StaticImageData } from 'next/image';
import { Tag } from '@/lib/interfaces';
import Link from 'next/link';
import { TechIcons } from '../techIcons/techIcons';
import { FaGithub } from 'react-icons/fa';
import { FiExternalLink } from 'react-icons/fi';

type CardStyle = "post" | "project"
type CardLayout = "grid" | "list"

type CardProps = {
	imageSrc: string | StaticImageData;
	title: string;
	category?: string;
	description?: string;
	href: string;
	tags: Tag[];
	cardStyle?: CardStyle;
	appUrl?: string; // Open project
	gitUrl?: string; // Open github repo
	layout?: CardLayout;
}

const CATEGORY_COLORS: Record<string, string> = {
	"Web Development": "#2563eb",
	"Data Analysis": "#0d9488",
	"Machine Learning": "#7c3aed",
	"Web Scraping": "#d97706",
	"Algorithms": "#db2777",
}

const CARD_THEMES: Record<CardStyle, { background: string; titleColor: string }> = {
	post: {
		background: "radial-gradient(circle, rgba(174, 238, 222, 0.4) 0%, rgba(150, 192, 255, 0.4) 100%)",
		titleColor: "#043fad",
	},
	project: {
		background: "radial-gradient(circle,rgba(219, 153, 81, 0.4) 0%, rgba(222, 115, 115, 0.4) 100%)",
		titleColor: "#a51010",
	},
}

const BlogPostCard = ({ imageSrc, title, category, href, description, tags, cardStyle = "post", appUrl, gitUrl, layout = "grid" }: CardProps) => {
	const { background, titleColor } = CARD_THEMES[cardStyle]
	const cardCssVars = { background, "--card-title-color": titleColor } as CSSProperties
	const categoryColor = category ? (CATEGORY_COLORS[category] ?? "#4b5563") : undefined

	return (
		<article className={`${styles.card} ${layout === "list" ? styles.listCard : ""}`} style={cardCssVars}>
			<Link
				href={href}
				className={styles.cardContent}
				rel="noopener noreferrer"
			>
				<Image
					src={imageSrc}
					alt={title}
					width={400}
					height={250}
					className={styles.cardImg}
				/>

				<div className={styles.cardTitle}>
					<h2>{title}</h2>
					{category && (
						<span className={styles.cardCategory} style={{ backgroundColor: categoryColor }}>
							{category}
						</span>
					)}
				</div>
				{
					description &&
					<div className={styles.cardDescription}>
						<p>{description}</p>
					</div>
				}
				{
					tags?.length > 0 &&
					<TechIcons items={tags} />
				}
			</Link>

			{
				(appUrl || gitUrl) &&
				<div className={styles.cardActions}>
					{appUrl &&
						<Link
							href={appUrl}
							className={`${styles.cardAction} ${styles.primaryAction}`}
							target="_blank"
							rel="noopener noreferrer"
						>
							<FiExternalLink aria-hidden="true" />
							<span>Open in app</span>
						</Link>
					}
					{gitUrl &&
						<Link
							href={gitUrl}
							className={styles.cardAction}
							target="_blank"
							rel="noopener noreferrer"
						>
							<FaGithub aria-hidden="true" />
							<span>Open in Git</span>
						</Link>
					}
				</div>
			}
		</article>
	)
}

export default BlogPostCard