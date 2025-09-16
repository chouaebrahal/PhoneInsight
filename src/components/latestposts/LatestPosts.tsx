import SearchBar from "../searchbar/SearchBar";
import { PageInfo, Post } from "../../lib/types";
import PostCard from "../postCard/PostCard";
import Link from "next/link";

type LatesPostsProps = {
  searchTerm?: string;
  categoryTerm?: string;
  posts: Post[];
  pageInfo?: PageInfo;
};

const LatestPosts = ({
  searchTerm,
  categoryTerm,
  posts,
  pageInfo,
}: LatesPostsProps) => {
  const [latest, ...others] = posts;
  
  return (
    <div>
      {/* Posts layout */}
      <div className="container mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10 mb-10">
        
        {/* Latest post (left side, half width) */}
        <div>
          {latest ? (
            <PostCard
              key={latest.id}
              post={latest}
              latest={true}
            />
          ):(
            <div>No posts to display</div>
          )}
        </div>

        {/* Other posts (right side, half width) */}
        <div className="grid grid-cols-2 gap-4">
          {others && others.length > 0 ? (
            others.map((post) => (
              <PostCard
                key={post.id}
                post={post}
                latest={false}
              />
            ))
          ) : (
            <p></p>
          )}
        </div>

      </div>

      {/* Pagination */}
      <div className="w-full flex justify-between mt-7 container mx-auto">
        <div>
          {pageInfo?.hasPreviousPage && (
            <Link
              className="block px-6 py-2 bg-[var(--primary)] text-blue-800 text-sm font-medium rounded-full hover:bg-blue-200 transition-colors cursor-pointer"
              href={{
                pathname: '/blog',
                query: {
                  before: pageInfo.startCursor,
                  ...((searchTerm || categoryTerm) && { searchTerm, categoryTerm })
                }
              }}
            >
              Previous
            </Link>
          )}
        </div>

        <div>
          {pageInfo?.hasNextPage && (
            <Link
              className="block px-6 py-2 bg-[var(--primary)] text-blue-800 text-sm font-medium rounded-full hover:bg-blue-200 transition-colors cursor-pointer"
              href={{
                pathname: '/blog',
                query: {
                  after: pageInfo.endCursor,
                  ...((searchTerm || categoryTerm) && { searchTerm, categoryTerm })
                }
              }}
            >
              Next
            </Link>
          )}
        </div>
      </div>
    </div>
  );
};

export default LatestPosts;
