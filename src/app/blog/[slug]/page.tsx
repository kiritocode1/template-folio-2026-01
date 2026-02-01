import { getBlogBySlug, getAllBlogs } from "@/lib/blogs";
import { MDXRemote } from "next-mdx-remote/rsc";
import rehypePrettyCode from "rehype-pretty-code";
import BlogPostClient from "@/components/BlogPostClient";

export async function generateStaticParams() {
    const blogs = getAllBlogs();
    return blogs.map((blog) => ({
        slug: blog.slug,
    }));
}

export default async function BlogPost({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const blog = getBlogBySlug(slug);

    if (!blog) {
        return <div>Post not found</div>;
    }

    const options = {
        theme: 'github-dark',
        keepBackground: true,
    };

    const content = (
        <MDXRemote
            source={blog.content}
            options={{
                mdxOptions: {
                    rehypePlugins: [[rehypePrettyCode, options]],
                },
            }}
        />
    );

    return <BlogPostClient blog={blog}>{content}</BlogPostClient>;
}
