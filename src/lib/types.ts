export type Category = {
     id:string;
     name:string;
     slug:string;
} 
export type Posts = {
  posts:Post[];
  pageInfo: PageInfo;
  searchTerm?: string;
  category?: string;
}
export type Tag = {
  id: string;
  name: string;
  slug: string;
}
export type Post = {
  id: string;
  databaseId: number;
  title: string;
  slug: string;
  excerpt: string;
  date: string;
  commentCount: number;
  content: string;
  likes: number;
  author: {
    node: {
      id: string;
      name: string;
      slug: string;
      description: string;
      avatar: {
        url: string;
        width: number;
        height: number;
      };
    };
  };
  tags: {
    nodes: Tag[];
  };
  featuredImage: {
    node: {
      sourceUrl: string;
      altText: string;
    };
  } | null;
  categories: {
    nodes: {
      name: string;
      slug: string;
    }[];
  };
  brands: {
    nodes: Brand[];
  };
  phoneMedia: phoneMedia;
  phoneSpecifications: PhoneSpecifications;
};
export type PageInfo = {
    hasNextPage: boolean;
    hasPreviousPage: boolean;
    startCursor: string;
    endCursor: string;
  }
export type Comment = {
  id: string;
  content: string;
  date: string;
  author: {
    node: {
      name: string;
      avatar: { url: string };
    };
  };
}
type phoneMedia = {
  phoneGallery: {
    galleryimage1?: {
      node: {
        sourceUrl: string;
      };
    };
    galleryimage2?: {
      node: {
        sourceUrl: string;
      };
    };
    galleryimage3?: {
      node: {
        sourceUrl: string;
      };
    };
  };
};
type ImageNode = {
  node: {
    altText: string | null;
    sourceUrl: string | null;
  };
};
type PhoneSpecifications= {
        phoneSpecifications?: {
          battery?: {
            specName?: string | null;
            specDescription?: string | null;
          } | null;
          camera?: {
            specName?: string | null;
            specDescription?: string | null;
            specImages?: {
              specImage1?: ImageNode | null;
              specImage2?: ImageNode | null;
            } | null;
          } | null;
          displaySize?: {
            specName?: string | null;
            specDescription?: string | null;
            image?: ImageNode | null;
          } | null;
          os?: {
            specName?: string | null;
            specDescription?: string | null;
          } | null;
          phoneModel?: {
            specName?: string | null;
            specDescription?: string | null;
            specImages?: {
              specImage1?: ImageNode | null;
              specImage2?: ImageNode | null;
              specImage3?: ImageNode | null;
              specImage4?: ImageNode | null;
              specImage5?: ImageNode | null;
              specImage6?: ImageNode | null;
            } | null;
            colors?:string | null;
          } | null;
          processor?: {
            specName?: string | null;
            specDesc?: string | null;
          } | null;
          ram?: {
            specName?: string | null;
            specDescription?: string | null;
          } | null;
          storage?: {
            specName?: string | null;
            specDescription?: string | null;
          } | null;
          price?:string | null
        } | null;
      } | null;


export type BrandImageNode = {
  node: {
    altText: string;
    sourceUrl: string;
  };
};

export type BrandImage = {
  brandImage: BrandImageNode;
};

export type Brand = {
  name: string;
  slug: string;
  brandimage: BrandImage;
};


