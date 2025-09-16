import CommentsClient from "@/components/comments/CommentsClient";
import IconsClient from "@/components/icons/IconsClient";
import ImageCarousel from "@/components/imagecarousel/ImageCarousel";
import SinglePostHeader from "@/components/singlePostheader/SinglePostHeader";
import { getAllPosts, getCategories, getPostWithComments } from "@/lib/queries";
import PhoneSpecDetail from "@/components/phonespecdetail/PhoneSpecDetail";
import { Post } from "@/lib/types";
import { Calendar, Heart, MessageCircle, Share2, Tag } from "lucide-react";
import Image from "next/image";

import Link from "next/link";

interface PostPageProps {
  params: {
    slug: string;
  };
}

// Utility function to format date as "Month Day, Year"
function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString(undefined, {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

const PostPage = async ({ params }: PostPageProps) => {
  const { slug } = await params;

  const { posts } = await getAllPosts();
  const post = posts.find((p) => p.slug === slug);
  if (!post) {
    return <div>Post not found</div>;
  }
  console.log(post);
  const commentsData = await getPostWithComments(slug);
  const comments = Array.isArray(commentsData) ? commentsData : [];
  const galleryArray = Object.values(post.phoneMedia.phoneGallery).filter(
    Boolean
  );
  return (
    <div>
      <SinglePostHeader likess={post.likes} postid={post.databaseId} />

       {/* Featured Image */}
      <div className="relative  z-2 flex flex-col items-center">
        <img
          src={post.featuredImage?.node.sourceUrl}
          alt={post.featuredImage?.node.altText}
          className=" h-full "
        />
                 
      </div>
      <div className="bg-[var(--bg-alt)]">
     
      
    
     

      <PhoneSpecDetail
        phoneSpecifications={post.phoneSpecifications?.phoneSpecifications}
      />
       {/* Content */}
      <article className="container mx-auto p-4 mb-12">
        <div className="flex flex-col justify-between  ">
          {/* <div
            className="content w-[60%] mx-auto text-[var(--foregound)]   text-justify"
            dangerouslySetInnerHTML={{ __html: post.content }}
          /> */}
   
          <div className="w-full h-[100vh]">
            <ImageCarousel images={galleryArray} alt={post.title} />
          </div>
        </div>
      </article>
      </div>
          {/* Main Content */}
      <div className="container  text-center mx-auto px-4 sm:px-6 lg:px-8 py-8">
       

        {/* Title */}
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[var(--foreground)] teleading-tight mt-20">
          {post.title}
        </h1>
         {/* Categories */}
        <div className="flex justify-center flex-wrap gap-2 mb-4">
          {post.categories.nodes.map((category) => (
            <span
              key={category.slug}
              className="px-3 py-1 bg-[var(--primary)] text-black text-sm font-medium rounded-full hover:bg-[var(--secondary)] transition-colors cursor-pointer"
            >
              {category.name}
            </span>
          ))}
        </div>
        <h1></h1>
      </div>
      {/* Tags */}
      {post.tags.nodes && post.tags.nodes.length > 0 && (
        <div className="container mx-auto mb-8">
          <h3 className="text-lg font-semibold text-gray-900 mb-3">Tags</h3>
          <div className="flex flex-wrap gap-2">
            {post.tags.nodes.map((tag) => (
              <span
                key={tag.id}
                className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-md hover:bg-gray-200 transition-colors cursor-pointer flex items-center space-x-1"
              >
                <Tag size={14} />
                <span>{tag.name}</span>
              </span>
            ))}
          </div>
        </div>
      )}
      
      

      {/* Author Bio */}
      {/* <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-8">
          <div className="flex items-start space-x-4">
            <img
              src={post.author.node.avatar.url}
              alt={post.author.node.name}
              className="w-16 h-16 rounded-full object-cover flex-shrink-0"
            />
            <div className="flex-1">
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                About {post.author.node.name}
              </h3>
              {post.author.node.description && (
                <p className="text-gray-600 leading-relaxed">
                  {post.author.node.description}
                </p>
              )}
            </div>
          </div>
        </div> */}

      {/* Comments Section */}
        {/* Meta Information */}
      <div className="container mx-auto flex flex-col sm:flex-row sm:items-center sm:justify-between my-8 p-6 bg-white rounded-lg shadow-sm border border-[var(--primary)]">
        <div className="flex items-center space-x-4 mb-4 sm:mb-0">
          <img
            src={post.author.node.avatar.url}
            alt={post.author.node.name}
            className="w-12 h-12 rounded-full object-cover"
          />
          <div>
            <p className="font-semibold text-gray-900">
              {post.author.node.name}
            </p>
            <div className="flex items-center space-x-4 text-sm text-gray-600">
              <div className="flex items-center space-x-1">
                <Calendar size={16} />
                <span>{formatDate(post.date)}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center space-x-4 text-sm text-gray-600">
          <div className="flex items-center space-x-1">
            <MessageCircle size={16} />
            <span>{post.commentCount} comments</span>
          </div>
        </div>
      </div>
      <CommentsClient comments={comments} postid={post.databaseId} />
    </div>
  );
};

export default PostPage;
