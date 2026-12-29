import React from 'react'
import styles from './techStack.module.css'
import TechFigure from './techFigure';
// import TitleBand from '../header/titleBand';
import PageHeader from '../header/pageHeader';

const TechStackSection = () => {
    return (
        <section className={styles.section} id='mytechstack'>
            {/* <TitleBand>Tech Stack</TitleBand> */}
            <PageHeader
                spanColor='var(--tech-stack-span-color)'>
                An interactive view of the <span>tech stack</span> i use.
            </PageHeader>
            <div className={styles.figure}>
                <TechFigure />
            </div>
        </section>
    )
}
export default TechStackSection