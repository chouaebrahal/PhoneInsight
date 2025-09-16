import Categories from "@/components/categories/Categories";
import LatestPosts from "@/components/latestposts/LatestPosts";
import PagesHeading from "@/components/pagesheading/PagesHeading";
import SinglePostHeader from "@/components/singlePostheader/SinglePostHeader";
import { getAllPosts, getCategories } from "@/lib/queries";
import Image from "next/image";

export default async function  Home() {

  const categories  = await getCategories();
  const { posts } = await getAllPosts();

  return (
   <div className=" min-h-screen">
    <PagesHeading
      title="Welcome to Our Blog"
      views={1234}
      author={{ name: "Chouaeb Rahal", avatar: "/images/49.png" }}
      publishedAt= "September 11, 2025"
    />
    <LatestPosts
      posts={posts}
    />
   </div>
  );
}
