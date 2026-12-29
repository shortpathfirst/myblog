"use client";

import Image from 'next/image'
import styles from './expertiseSection.module.css'
import serviceList from '@/content/expertises.json'
// import TitleBand from '../header/titleBand';
import ExpertiseCard from './expertiseCard/expertiseCard';
import filesvg from '@/assets/file.svg'
import { getAssetPath } from '@/lib/constants';
import PageHeader from '../header/pageHeader';

function ExpertiseSection() {
    return (
        <section className={styles.section} id='expertise'>
            {/* <TitleBand>What I Do</TitleBand>
            <table className={styles.expertiseTable}>
                <thead>
                    <tr>
                        <th id='data-heading' scope='col'>
                            <span className={styles.tableHeading}>
                                <span className={styles.tableIcon} aria-hidden>
                                    <Image
                                        className={styles.logo}
                                        height={26}
                                        width={26}
                                        src={getAssetPath('/myblog/expertiseImages/presentation-chart-svgrepo-com.svg')}
                                        alt=''
                                    />
                                </span>
                                Data
                            </span>
                        </th>
                        <th id='software-heading' scope='col'>
                            <span className={styles.tableHeading}>
                                <span className={styles.tableIcon} aria-hidden>
                                    <Image
                                        className={styles.logo}
                                        height={26}
                                        width={26}
                                        src={getAssetPath('/myblog/expertiseImages/coding-svgrepo-com.svg')}
                                        alt=''
                                    />
                                </span>
                                Software
                            </span>
                        </th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td headers='data-heading'>
                            <div className={styles.mobileHeading} aria-hidden>
                                <span className={styles.tableIcon}>
                                    <Image
                                        className={styles.logo}
                                        height={24}
                                        width={24}
                                        src={getAssetPath('/myblog/expertiseImages/presentation-chart-svgrepo-com.svg')}
                                        alt=''
                                    />
                                </span>
                                Data
                            </div>
                            <p className={styles.intro}>
                                The full lifecycle: collection and cleaning, exploratory analysis, statistical testing, feature engineering, predictive modeling and reporting.
                            </p>
                            <ul>
                                <li>Clean and explore data; apply statistical testing and feature engineering.</li>
                                <li>Build and evaluate predictive models, supervised or unsupervised learning</li>
                                <li>Explain results and share insights through dashboards</li>
                            </ul>
                        </td>
                        <td headers='software-heading'>
                            <div className={styles.mobileHeading} aria-hidden>
                                <span className={styles.tableIcon}>
                                    <Image
                                        className={styles.logo}
                                        height={24}
                                        width={24}
                                        src={getAssetPath('/myblog/expertiseImages/coding-svgrepo-com.svg')}
                                        alt=''
                                    />
                                </span>
                                Software
                            </div>
                            <p className={styles.intro}>
                                Full-stack applications, containerized and documented.
                            </p>
                            <ul>
                                <li>Design APIs with Flask or Express; build interfaces with React and Vite.</li>
                                <li>Use Docker, authentication, and system design fundamentals.</li>
                                <li>Automate with Beautiful Soup and Playwright; integrate agents and LLMs.</li>
                            </ul>
                        </td>
                    </tr>
                </tbody>
            </table>
            <TitleBand>Skills</TitleBand> */}
              <PageHeader
                spanColor='var(--expertise-span-color)'>
                 A quick overview of the <span>technologies and domains</span> I work with.
            </PageHeader>
            <div className={styles.cardsList}>
                {serviceList.map((service, i) => (
                    <ExpertiseCard
                        key={i}
                        icon={
                            <Image
                                className={styles.logo}
                                height={72}
                                width={72}
                                src={getAssetPath(service.url) || filesvg}
                                alt={service.name}
                            />
                        }
                        title={service.name}
                        description={service.description}
                        points={service.points}
                        technologies={service.technologies}
                    />
                ))}
            </div>
        </section>
    )
}
export default ExpertiseSection