import { Tag } from '@/lib/interfaces'
import React from 'react'
import styles from './techIcons.module.css'
import Image from 'next/image'
import { getAssetPath } from '@/lib/constants'


export const TechIcons = ({ items }: { items: Tag[] }) => {
    return (
        <div className={styles.iconsContainer}>
            {items
                .filter(item => item.url)
                .map((item, i) => (
                    <span key={i} className={styles["technology-icon"]}>
                        <Image src={getAssetPath(item.url)} alt={item.name} width={30} height={30} />
                    </span>
                ))}
        </div>
    )
}
