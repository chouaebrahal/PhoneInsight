"use server";

import { PageInfo, Post, Posts, Category, Comment, Brand } from "@/lib/types";
import { sanitizeHtml, stripHtml } from "./server-utils";

const GRAPHQL_ENDPOINT = `${process.env.WORDPRESS_URL}graphql`;

export const getCategories = async (): Promise<Category[]> => {
  const query = `
    query getCategories {
      categories(first: 100) {
        nodes {
          id
          name
          slug
        }
      }
    }
  `;

  const res = await fetch(GRAPHQL_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query }),
    next: { revalidate: 3600 },
  });

  if (!res.ok) throw new Error("Failed to fetch categories");
  const json = await res.json();
  return json.data.categories.nodes as Category[];
};
export const getBrands = async (): Promise<Brand[]> => {
  const query = `
   query GetBrands {
  brands {
    nodes {
      id
      name
      slug
      brandimage {
        brandImage {
          node {
            altText
            sourceUrl
          }
        }
      }
    }
  }
}
  `;

  const res = await fetch(GRAPHQL_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query }),
    next: { revalidate: 3600 },
  });

  if (!res.ok) throw new Error("Failed to fetch categories");
  const json = await res.json();
  return json.data.brands.nodes as Brand[];
};


// Add this to your queries file
export const searchPosts = async (searchTerm: string) => {
  const query = `
    query SearchPosts($search: String!) {
      posts(where: { search: $search }, first: 20) {
        nodes {
          id
          title
          slug
          excerpt
          featuredImage {
            node {
              altText
              sourceUrl
            }
          }
          brands {
            nodes {
              name
              slug
            }
          }
        }
      }
    }
  `;
  
  // Replace with your GraphQL endpoint
  const response = await fetch(GRAPHQL_ENDPOINT, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      query,
      variables: { search: searchTerm }
    })
  });
  
  const data = await response.json();
  console.log("from the search" +data);
  return data.data?.posts?.nodes || [];
};






export async function getAllPosts(
  searchTerm: string = "",
  brand: string = "",
  params: { before?: string | null; after?: string | null } = {}
): Promise<Posts> {
  const isPrevious = !!params.before;

  const query = `
    query GetPosts(
      $first: Int,
      $last: Int,
      $after: String,
      $before: String,
      $search: String,
      $brand: String
    ) {
      posts(
        first: $first
        last: $last
        after: $after
        before: $before
        where: { search: $search, brandSlug:$brand }
      ) {
        nodes {
          id
          title
          excerpt
          date
          slug
          commentCount
          content
          databaseId
          likes
          phoneMedia {
            phoneGallery {
              galleryimage1 {
                node {
                  sourceUrl
                  altText
                }
              }
              galleryimage2 {
                node {
                  sourceUrl
                  altText
                }
              }
              galleryimage3 {
                node {
                  sourceUrl
                  altText
                }
              }
            }
          }
 phoneSpecifications {
        phoneSpecifications {
          battery{
            specName
            specDescription
          }
          camera {
            specDescription
            specName
            specImages {
              specImage1 {
                node {
                  altText
                  sourceUrl
                }
              }
              specImage2 {
                node {
                  altText
                  sourceUrl
                }
              }
            }
          }
          displaySize {
            specDescription
            specName
            image {
              node {
                altText
                sourceUrl
              }
            }
          }
          os {
            specDescription
            specName
          }
          phoneModel {
            specName
            specDescription
            specImages {
              specImage1 {
                node {
                  altText
                  sourceUrl
                }
              }
              specImage2 {
                node {
                  altText
                  sourceUrl
                }
              }
              specImage3 {
                node {
                  altText
                  sourceUrl
                }
              }
              specImage4 {
                node {
                  altText
                  sourceUrl
                }
              }
              specImage5 {
                node {
                  altText
                  sourceUrl
                }
              }
              specImage6 {
                node {
                  altText
                  sourceUrl
                }
              }
            }
            colors  
          }
          processor {
            specDesc
            specName
          }
          ram {
            specDescription
            specName
          }
          storage {
            specDescription
            specName
          }
          price  
        }
      }
          author {
            node {
              id
              name
              slug
              description
              avatar {
                url
                width
                height
              }
            }
          }
          tags {
            nodes {
              id
              name
              slug
              description
            }
          }
          categories {
            nodes {
              name
              slug
            }
          }
          brands {
            nodes {
              name
              slug
              brandimage {
                brandImage {
                  node {
                    altText
                    sourceUrl
                  }
                }
              }
            }
          }
          featuredImage {
            node {
              sourceUrl
              altText
            }
          }
        }
        pageInfo {
          startCursor
          endCursor
          hasNextPage
          hasPreviousPage
        }
      }
    }
  `;

  const variables: any = {};
  if (isPrevious) {
    variables.last = 5;
    variables.before = params.before;
  } else {
    variables.first = 5;
    variables.after = params.after;
  }
  if (searchTerm) variables.search = searchTerm;
  if (brand) variables.brand = brand;

  const res = await fetch(GRAPHQL_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query, variables }),
    next: { revalidate: 5 },
  });

  if (!res.ok) throw new Error("Failed to fetch posts");

  const json = await res.json();

  // Sanitize excerpt server-side to ensure deterministic HTML for hydration
  const posts: Post[] = await Promise.all(
    (json?.data?.posts?.nodes || []).map(async (p: any) => ({
      ...p,
      excerpt: await stripHtml(p.excerpt ?? ""),
    }))
  );
  console.log(json);
  const pageInfo: PageInfo = json.data?.posts.pageInfo;

  return {
    posts,
    pageInfo,
    ...(searchTerm && { searchTerm }),
    ...(brand && { brand }),
  };
}






export async function getAllPosts2(
  searchTerm: string = "",
  category: string = "",
  params: { before?: string | null; after?: string | null } = {}
): Promise<Posts> {
  const isPrevious = !!params.before;

  const query = `
    query GetPosts($first: Int, $last: Int, $after: String, $before: String, $search: String, $categoryName: String) {
      posts(
        first: $first
        last: $last
        after: $after
        before: $before
        where: { search: $search, categoryName: $categoryName }
      ) {
        nodes {
          id
          title
          excerpt
          date
          slug
          commentCount
          content
          databaseId
          likes
          phoneMedia {
            phoneGallery {
                galleryimage1 {
                  node {
                    sourceUrl
                    altText
                  }
                }
                galleryimage2 {
                  node {
                    sourceUrl
                    altText
                  }
                }
                galleryimage3 {
                  node {
                    sourceUrl
                    altText
                  }
                }
           }
          }
          phoneSpecifications {
              phoneSpecifications {
                  camera
                  os
                  phoneModel
                  price
                  processor
                  ram
                  releaseDate
                  storage
                  displaySize
              }
          }
          author {
            node {
              id
              name
              slug
              description
              avatar {
                url
                width 
                height
              }
          }
        }  
          # Tags
          tags {
            nodes {
              id
              name
              slug
              description
            }
          }
          categories {
            nodes {
              name
              slug
            }
          }
              
        
          featuredImage {
            node {
              sourceUrl
              altText
            }
          }
        }
        pageInfo {
          startCursor
          endCursor
          hasNextPage
          hasPreviousPage
        }
        
      }
    }
  `;

  const variables: any = {};
  if (isPrevious) {
    variables.last = 5;
    variables.before = params.before;
  } else {
    variables.first = 5;
    variables.after = params.after;
  }
  if (searchTerm) variables.search = searchTerm;
  if (category) variables.categoryName = category;

  const res = await fetch(GRAPHQL_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query, variables }),
    next: { revalidate: 5 },
  });

  if (!res.ok) throw new Error("Failed to fetch posts");
  const json = await res.json();
  console.log(json);

  // Sanitize excerpt server-side to ensure deterministic HTML for hydration
  const posts: Post[] = await Promise.all(
    (json?.data?.posts?.nodes || []).map(async (p: any) => ({
      ...p,
      // Strip HTML from excerpt to ensure deterministic plain-text rendering
      excerpt: await stripHtml(p.excerpt ?? ""),
    }))
  );
  const pageInfo: PageInfo = json.data.posts.pageInfo;

  return {
    posts,
    pageInfo,
    ...(searchTerm && { searchTerm }),
    ...(category && { category }),
  };
}

export const getPostWithComments = async (
  slug: string
): Promise<Comment[] | null> => {
  const query = `
    query GetPostWithComments($slug: ID!) {
  post(id: $slug, idType: SLUG) {
    id
    title
    content
    commentCount
    databaseId
    comments(first: 10) {
      nodes {
        id
        content
        date
        author {
          node {
            name
            avatar {
              url
            }
          }
        }
      }
    }
  }
}

  `;

  const res = await fetch(GRAPHQL_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      query,
      variables: { slug },
    }),
    cache: "no-store", // ISR caching, adjust if needed
  });
  if (!res.ok) throw new Error("Failed to fetch post comments");
  const json = await res.json();
  const post = json?.data?.post;
  if (!post) return null;

  const nodes = post.comments?.nodes ?? [];
  // Sanitize comment HTML content server-side
  const sanitized: Comment[] = await Promise.all(
    (nodes as any[]).map(async (c) => ({
      ...c,
      content: await sanitizeHtml(c.content ?? ""),
    }))
  );

  return sanitized;
};

export const addComment = async (
  postId: number,
  content: string,
  author: string,
  authorEmail: string
) => {
  const mutation = `
    mutation CREATE_COMMENT(
      $commentOn: Int!
      $content: String!
      $author: String!
      $authorEmail: String!
    ) {
      createComment(
        input: {
          commentOn: $commentOn
          content: $content
          author: $author
          authorEmail: $authorEmail
        }
      ) {
        success
        comment {
          id
          content
          date
          author {
            node {
              name
              avatar {
                url
              }
            }
          }
        }
      }
    }
  `;

  // Ensure postId is a number
  const res = await fetch(GRAPHQL_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      query: mutation,
      variables: {
        commentOn: parseInt(String(postId), 10), // ensure it's a number
        content,
        author,
        authorEmail,
      },
    }),
  });

  const { data, errors } = await res.json();
  if (errors) throw new Error(errors[0].message);

  return data.createComment.comment; // ✅ this is the saved comment
};

export const addLikes = async (postId: number) => {
  console.log("postid from addlikes" + postId);
  const mutation = `
    mutation LikePost($postId: ID!) {
      likePost(input: {postId: $postId}) { 
        post { 
          id
          databaseId
          likes 
        } 
        success 
      } 
    }
  `;

  const res = await fetch(GRAPHQL_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      query: mutation,
      variables: {
        postId: postId, // Use the GraphQL global ID directly
      },
    }),
  });

  const { data } = await res.json();

  console.log("Mutation success:");
  console.log("Likes data:", data.likePost);
  return data.likePost;
};

// This function removes a like from a post
export const removeLikes = async (postId: number) => {
  const mutation = `
    mutation UnlikePost($postId: ID!) {
      unlikePost(input: {postId: $postId}) { 
        post { 
          id
          databaseId
          likes 
        } 
        success 
      } 
    }
  `;

  const res = await fetch(GRAPHQL_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      query: mutation,
      variables: {
        postId: postId,
      },
    }),
  });

  const { data } = await res.json();
  return data.unlikePost;
};

// export const addLike = async (postId: number) => {
//   const mutation = `
//     mutation INCREMENT_LIKE($postId: Int!) {
//       incrementPostLike(input: { postId: $postId }) {
//         likes
//         post {
//           databaseId
//         }
//       }
//     }
//   `;

//   const res = await fetch(GRAPHQL_ENDPOINT, {
//     method: "POST",
//     headers: { "Content-Type": "application/json" },
//     body: JSON.stringify({
//       query: mutation,
//       variables: { postId: parseInt(String(postId), 10) },
//     }),
//   });

//   const { data, errors } = await res.json();
//   if (errors) throw new Error(errors[0].message);

//   return data.incrementPostLike.likes; // ✅ returns the new like count
// };

// export const getLikes = async (postId: number) => {
//   const query = `
//     query GET_LIKES($id: ID!) {
//       post(id: $id, idType: DATABASE_ID) {
//         databaseId
//         likes
//       }
//     }
//   `;

//   const res = await fetch(GRAPHQL_ENDPOINT, {
//     method: "POST",
//     headers: { "Content-Type": "application/json" },
//     body: JSON.stringify({
//       query,
//       variables: { id: parseInt(String(postId), 10) },
//     }),
//   });

//   const { data, errors } = await res.json();
//   if (errors) throw new Error(errors[0].message);

//   return data.post.likes ?? 0; // ✅ returns current likes count
// };
