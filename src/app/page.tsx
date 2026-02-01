import { getAllBlogs } from "@/lib/blogs";
import HomeClient from "@/components/HomeClient";

export default function Home() {
  const blogs = getAllBlogs();

  return <HomeClient blogs={blogs} />;
}
