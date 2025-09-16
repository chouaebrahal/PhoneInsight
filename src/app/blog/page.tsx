import LatestPosts from '@/components/latestposts/LatestPosts'
import PagesHeading from '@/components/pagesheading/PagesHeading'
import { getAllPosts } from '@/lib/queries'


type Params = Promise<{ slug: string }>
type SearchParams = Promise<{ [key: string]: string | string[] | undefined }>


const page = async ({ params, searchParams }: {
  params: Params
  searchParams: SearchParams
}) => {
  const searchParam = await searchParams;
  const searchTerm = typeof searchParam.search === "string" ? searchParam.search : "";
  const categoryTerm = typeof searchParam.brand === "string" ? searchParam.brand : "";
  const before = searchParam.before as string || null;
  const after = searchParam.after as string || null;

  const {posts,pageInfo} = await getAllPosts(searchTerm,categoryTerm,{before,after});
  const latestPostsProps ={
  posts,
  pageInfo,
  searchTerm,
  categoryTerm
  
  }

  return (
    <div>
      <PagesHeading />
      <LatestPosts {...latestPostsProps} />
    </div>
  )
}

export default page