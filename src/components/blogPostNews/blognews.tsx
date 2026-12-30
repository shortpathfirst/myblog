import React from 'react'
import { getBlogPosts } from '@/lib/posts';
import styles from './blognews.module.css'
import Link from 'next/link';
import PageHeader from '../header/pageHeader';
import BackgroundImage from '../backgroundImage/BackgroundImage';
import BlogPostCard from '../blogPostCard/blogpostcard';
import CardGrid from '../cardGrid/CardGrid';
import headerbackground from '@/assets/images/headerbackground.webp'
import default_thumb from '@/assets/default_thumb.png'

const BlogNews = async () => {
    const blogdata = (await getBlogPosts()).slice(0, 3);

    return (
        <section className={styles.newsSection}>
            <BackgroundImage src={headerbackground} />
            <PageHeader
                spanColor='#8169eb'>
                A small section of <span>recent project</span>
            </PageHeader>
            <CardGrid>
                {
                    blogdata.map((post, i) => (
                        <BlogPostCard
                            key={i}
                            imageSrc={post.metadata.imageUrl ?? default_thumb}
                            title={post.metadata.title}
                            href={`/blog/${post.slug}`}
                            description={post.metadata.description}
                            tags={post.metadata.tags}
                        />
                    ))
                }
            </CardGrid>
            <Link href={"/blog"}><button className={styles.btn}>Explore more</button></Link>
        </section>
    )
}

export default BlogNews