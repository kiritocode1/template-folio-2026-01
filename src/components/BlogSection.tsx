import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

interface BlogPost {
    slug: string;
    title: string;
    date: string;
    excerpt: string;
}

export default function BlogSection({ blogs }: { blogs: BlogPost[] }) {
    return (
        <section className="bg-white border-b border-black/80">
            <div className="max-w-[1600px] mx-auto grid grid-cols-1 md:grid-cols-12 divide-y md:divide-y-0 md:divide-x divide-black/80">

                {/* HEADER */}
                <div className="md:col-span-4 p-6 md:p-8 flex flex-col justify-between bg-[#f3f3f3] min-h-[300px]">
                    <div>
                        <span className="font-mono text-xs uppercase tracking-widest text-[#ff3300] mb-2 block">
                            05 / Journal
                        </span>
                        <h2 className="text-4xl font-black uppercase tracking-tight leading-[0.9]">
                            Thoughts <br />
                            & <span className="text-outline-black text-transparent hover:text-black transition-colors duration-500">Theories</span>
                        </h2>
                    </div>

                    <div className="flex items-end justify-between">
                        <div className="text-6xl font-serif italic opacity-20">¶</div>
                        <div className="font-mono text-[10px] uppercase opacity-60">
                            Index of ideas
                        </div>
                    </div>
                </div>

                {/* BLOG LIST */}
                <div className="md:col-span-8 grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-black/80">
                    {blogs.map((blog, index) => (
                        <Link href={`/blog/${blog.slug}`} key={blog.slug} className="group block relative h-full">
                            <div className="p-8 h-full flex flex-col justify-between hover:bg-[#ff3300] hover:text-white transition-colors duration-300">
                                <div className="flex justify-between items-start mb-8">
                                    <span className="font-mono text-xs border border-black group-hover:border-white px-2 py-1 rounded-full">{blog.date}</span>
                                    <ArrowUpRight className="w-6 h-6 opacity-0 group-hover:opacity-100 transition-opacity" />
                                </div>

                                <div>
                                    <h3 className="text-2xl font-bold uppercase leading-tight mb-4 group-hover:translate-x-2 transition-transform duration-300">
                                        {blog.title}
                                    </h3>
                                    <p className="font-mono text-sm opacity-60 group-hover:opacity-90 line-clamp-3">
                                        {blog.excerpt}
                                    </p>
                                </div>

                                <div className="absolute bottom-4 right-4 font-mono text-[10px] opacity-20 group-hover:opacity-100 group-hover:text-white">
                                    READ_ENTRY_0{index + 1}
                                </div>
                            </div>
                        </Link>
                    ))}

                    {/* Empty Filler if odd */}
                    {blogs.length % 2 !== 0 && (
                        <div className="bg-[url('/noise.png')] opacity-10 hidden md:block"></div>
                    )}
                </div>

            </div>
        </section>
    );
}
