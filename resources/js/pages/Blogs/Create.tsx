import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { BlogCategory } from '@/types/blog';
import { Head, Link, useForm } from '@inertiajs/react';
import { useState } from 'react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Blogs Create',
        href: '/blogs.create',
    },
];

interface Props {
    categories: BlogCategory[];
}

export default function Create({ categories }: Props) {
    const { data, setData, post, errors } = useForm({
        blogTitle: '',
        slug: '',
        content: '',
        blog_head: '',
        blog_footer: '',
        category_ids: [] as number[],
        featuredImage: null as File | null,
    });

    const [preview, setPreview] = useState<string | null>(null);

    function generateSlug(text: string) {
        return text
            .toLowerCase()
            .trim()
            .replace(/[^a-z0-9\s-]/g, '')
            .replace(/\s+/g, '-')
            .replace(/-+/g, '-');
    }

    function handleTitleChange(e: React.ChangeEvent<HTMLInputElement>) {
        const title = e.target.value;
        setData('blogTitle', title);

        if (!data.slug || data.slug === generateSlug(data.blogTitle)) {
            setData('slug', generateSlug(title));
        }
    }

    function toggleCategory(id: number) {
        if (data.category_ids.includes(id)) {
            setData('category_ids', data.category_ids.filter(cid => cid !== id));
        } else {
            setData('category_ids', [...data.category_ids, id]);
        }
    }

    function handleImageChange(e: React.ChangeEvent<HTMLInputElement>) {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            setData('featuredImage', file);

            const reader = new FileReader();
            reader.onloadend = () => {
                setPreview(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    }

    function submit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        post(route('blogs.store'));
    }

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Blog Create" />

            <div className="p-6">
                <div className="flex justify-between items-center mb-6">
                    <Link
                        href={route('blogs.index')}
                        className="px-3 py-2 text-sm font-medium text-white bg-blue-700 rounded-lg hover:bg-blue-800"
                    >
                        Back
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* Left Side - Blog Form */}
                    <div className='md:col-span-2'>
                        <form onSubmit={submit} className="space-y-6">
                            <div className=" bg-white dark:bg-gray-900 shadow rounded-xl p-6 mb-10">

                                <div>
                                    <label htmlFor="blogTitle" className="text-base font-semibold">
                                        Blog Title
                                    </label>
                                    <input
                                        id="blogTitle"
                                        name="blogTitle"
                                        value={data.blogTitle}
                                        onChange={handleTitleChange}
                                        placeholder="Enter blog title"
                                        className="mt-2 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:border-gray-700"
                                    />
                                    {errors.blogTitle && (
                                        <p className="text-red-500 text-sm mt-1">{errors.blogTitle}</p>
                                    )}
                                </div>

                                <div>
                                    <label htmlFor="slug" className="text-base font-semibold">
                                        Slug
                                    </label>
                                    <input
                                        id="slug"
                                        name="slug"
                                        value={data.slug}
                                        onChange={(e) => setData('slug', generateSlug(e.target.value))}
                                        placeholder="Auto-generated slug"
                                        className="mt-2 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:border-gray-700"
                                    />
                                    {errors.slug && (
                                        <p className="text-red-500 text-sm mt-1">{errors.slug}</p>
                                    )}
                                </div>

                                <div>
                                    <label htmlFor="content" className="text-base font-semibold">
                                        Content (HTML)
                                    </label>
                                    <textarea
                                        id="content"
                                        name="content"
                                        value={data.content}
                                        onChange={(e) => setData('content', e.target.value)}
                                        placeholder="Write your blog content..."
                                        className="mt-2 block w-full h-60 rounded-md border border-gray-300 px-3 py-2 shadow-sm font-mono resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:border-gray-700"
                                    />
                                    {errors.content && (
                                        <p className="text-red-500 text-sm mt-1">{errors.content}</p>
                                    )}
                                </div>



                            </div>
                            <div className=" bg-white dark:bg-gray-900 shadow rounded-xl p-6">



                                <div>
                                    <label htmlFor="blog_head" className="text-base font-semibold">
                                        Blog Head
                                    </label>
                                    <textarea
                                        id="blog_head"
                                        name="blog_head"
                                        value={data.blog_head}
                                        onChange={(e) => setData('blog_head', e.target.value)}
                                        placeholder="Write your blog head..."
                                        className="mt-2 block w-full h-40 rounded-md border border-gray-300 px-3 py-2 shadow-sm font-mono resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:border-gray-700"
                                    />
                                    {errors.blog_head && (
                                        <p className="text-red-500 text-sm mt-1">{errors.blog_head}</p>
                                    )}
                                </div>


                            </div>
                            <div className=" bg-white dark:bg-gray-900 shadow rounded-xl p-6">



                                <div>
                                    <label htmlFor="blog_footer" className="text-base font-semibold">
                                        Blog Footer
                                    </label>
                                    <textarea
                                        id="blog_footer"
                                        name="blog_footer"
                                        value={data.blog_footer}
                                        onChange={(e) => setData('blog_footer', e.target.value)}
                                        placeholder="Write your blog footer..."
                                        className="mt-2 block w-full h-40 rounded-md border border-gray-300 px-3 py-2 shadow-sm font-mono resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:border-gray-700"
                                    />
                                    {errors.blog_footer && (
                                        <p className="text-red-500 text-sm mt-1">{errors.blog_footer}</p>
                                    )}
                                </div>



                            </div>
                            <div className=" bg-white dark:bg-gray-900 shadow rounded-xl p-6">

                                <button
                                    type="submit"
                                    className="bg-green-600 hover:bg-green-700 text-white font-medium py-2 px-4 rounded-lg transition"
                                >
                                    Submit
                                </button>
                            </div>
                        </form>
                    </div>


                    {/* Right Side - Featured Image + Categories */}
                    <div className="bg-white dark:bg-gray-900 shadow rounded-xl p-6">
                        <div className="mb-4">
                            <label className="text-base font-semibold">Featured Image</label>
                            <input
                                type="file"
                                accept="image/*"
                                onChange={handleImageChange}
                                className="mt-2 block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border file:border-gray-300 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                            />
                            {preview && (
                                <img
                                    src={preview}
                                    alt="Preview"
                                    className="mt-4 w-full h-48 object-cover rounded-md border"
                                />
                            )}
                        </div>

                        <h2 className="text-lg font-semibold mb-4">Select Categories</h2>
                        <div className="space-y-3">
                            {categories.length > 0 ? (
                                categories.map((category) => (
                                    <label
                                        key={category.id}
                                        className="flex items-center space-x-2 p-2 rounded-md border border-gray-200 dark:border-gray-700 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800"
                                    >
                                        <input
                                            type="checkbox"
                                            value={category.id}
                                            checked={data.category_ids.includes(category.id)}
                                            onChange={() => toggleCategory(category.id)}
                                            className="text-blue-600 focus:ring-blue-500"
                                        />
                                        <span className="text-sm">{category.name}</span>
                                    </label>
                                ))
                            ) : (
                                <p className="text-gray-500 text-sm">No categories found</p>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </AppLayout >
    );
}
