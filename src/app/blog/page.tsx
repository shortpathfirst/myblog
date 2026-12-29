import default_thumb from '@/assets/default_thumb.png';
import blogabstract from '@/assets/images/blogabstract.webp';
import styles from '@/components/blogposts/blogpage.module.css';
import BlogPostCard from '@/components/blogposts/blogpostcard';
import PageHeader from '@/components/header/pageHeader';
import BackgroundImage from '@/components/backgroundImage/BackgroundImage';
import { getBlogPosts } from '@/lib/posts';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Blog posts page',
    description: 'Page to share some posts about computer science topics and algorithms',
}

const Page = async () => {
    const blogdata = await getBlogPosts()

    return (
        <section className={styles.pageSection} data-page="blog">
            <BackgroundImage src={blogabstract} />
            <PageHeader spanColor='var(--card-theme-post-title)'>
                <span>Blog</span> page
            </PageHeader>
            <div className={styles.cardContainer}>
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
            </div>
        </section>
    )
}

export default Page

