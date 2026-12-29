
import React from 'react'
import { getProjectsData, } from '@/lib/projects';
import styles from '@/components/blogposts/blogpage.module.css'
import PageHeader from '@/components/header/pageHeader';
import BackgroundImage from '@/components/backgroundImage/BackgroundImage';
import { Metadata } from 'next';
import { ProjectsInfo } from '@/lib/interfaces';
import projectabstract from '@/assets/images/projectabstract.webp'
import ProjectGallery from '@/components/blogposts/ProjectGallery';

export const metadata: Metadata = {
    title: 'Projects page',
    description: 'Page with a list of personal projects',
}

const Projects = () => {
    const projectsData: ProjectsInfo[] = getProjectsData();

    return (
        <section className={styles.pageSection} data-page="projects">
            <BackgroundImage src={projectabstract} />
            <PageHeader spanColor='var(--card-theme-project-title)'>
                <span>Project</span> page
            </PageHeader>

            <ProjectGallery projects={projectsData} />
        </section>
    )
}

export default Projects