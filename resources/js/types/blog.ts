export type Blog = {
    id: number;
    blogTitle: string;
    slug: string;
    content: string;
    blog_head: string;
    blog_footer: string;
    featured_image: string;
    created_at: string;
    updated_at: string;
    categories: BlogCategory[];
};

export interface BlogCategory {
    id: number;
    name: string;
}

// types/blog-category.ts
export interface BlogCategory {
    id: number;
    blog_category_name: string;
    slug: string;
    description: string | null;
    created_at: string;
    updated_at: string;
}
