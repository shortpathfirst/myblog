import React from 'react'
import styles from './techStack.module.css'
import TechFigure from './techFigure';
import TitleBand from '../header/titleBand';

const TechStackSection = () => {
    return (
        <section className={styles.section} id='mytechstack'>
            <TitleBand>Tech Stack</TitleBand>
            <div className={styles.figure}>
                <TechFigure />
            </div>
        </section>
    )
}
export default TechStackSection