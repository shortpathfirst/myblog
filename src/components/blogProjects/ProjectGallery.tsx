'use client'

import { useState } from 'react'
import { FiGrid, FiList } from 'react-icons/fi'
import BlogPostCard from '../blogPostCard/blogpostcard'
import CardGrid from '../cardGrid/CardGrid'
import { ProjectsInfo } from '@/lib/interfaces'
import styles from './ProjectGallery.module.css'
import default_thumb2 from '@/assets/default_thumb2.png'


const ProjectGallery = ({ projects }: { projects: ProjectsInfo[] }) => {
    const [view, setView] = useState<'grid' | 'list'>('grid')

    return (
        <>
            <div className={styles.viewToolbar}>
                <span className={styles.projectCount}>{projects.length} projects</span>
                <div className={styles.viewSwitcher} role="group" aria-label="Project layout">
                    <button
                        type="button"
                        className={view === 'grid' ? styles.activeView : styles.viewButton}
                        aria-pressed={view === 'grid'}
                        onClick={() => setView('grid')}
                    >
                        <FiGrid aria-hidden="true" />
                        <span>Grid</span>
                    </button>
                    <button
                        type="button"
                        className={view === 'list' ? styles.activeView : styles.viewButton}
                        aria-pressed={view === 'list'}
                        onClick={() => setView('list')}
                    >
                        <FiList aria-hidden="true" />
                        <span>List</span>
                    </button>
                </div>
            </div>

            <CardGrid layout={view}>
                {projects.map((post) => (
                    <BlogPostCard
                        key={post.metadata.title}
                        imageSrc={post.metadata.thumbnail || default_thumb2}
                        title={post.metadata.title}
                        category={post.metadata.category}
                        href={post.url ?? post.gitUrl ?? '#'}
                        description={post.metadata.description}
                        tags={post.metadata.tags}
                        appUrl={post.url && !post.url.includes('github.com') ? post.url : undefined}
                        gitUrl={post.url?.includes('github.com') ? post.url : post.gitUrl}
                        cardStyle="project"
                        layout={view}
                    />
                ))}
            </CardGrid>
        </>
    )
}

export default ProjectGallery
