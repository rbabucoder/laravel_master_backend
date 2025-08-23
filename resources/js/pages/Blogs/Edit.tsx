import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { BlogCategory, Blog } from '@/types/blog';
import { Head, Link, useForm } from '@inertiajs/react';
import { useState, ChangeEvent } from 'react';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Blogs', href: '/blogs' },
    { title: 'Edit Blog', href: '#' },
];

interface EditProps {
    blogData: Blog;
    categories: BlogCategory[];
}

export default function Edit({ blogData, categories }: EditProps) {
    const { data, setData, put, errors, processing } = useForm({
        blogTitle: blogData.blogTitle || '',
        slug: blogData.slug || '',
        content: blogData.content || '',
        featured_image: null as File | null,
        categories: blogData.categories?.map((cat) => cat.id) || [],
    });

    const [preview, setPreview] = useState<string | null>(
        blogData.featured_image ? `/storage/${blogData.featured_image}` : null
    );

    const handleTitleChange = (e: ChangeEvent<HTMLInputElement>) => {
        const title = e.target.value;
        setData('blogTitle', title);
        setData(
            'slug',
            title
                .toLowerCase()
                .replace(/[^a-z0-9]+/g, '-')
                .replace(/(^-|-$)+/g, '')
        );
    };

    const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            setData('featured_image', file);
            setPreview(URL.createObjectURL(file));
        }
    };

    const handleCategoryChange = (id: number) => {
        const newCategories = data.categories.includes(id)
            ? data.categories.filter((c) => c !== id)
            : [...data.categories, id];
        setData('categories', newCategories);
    };

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        put(route('blogs.update', blogData.id));
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Edit Blog" />

            <div className="max-w-3xl mx-auto p-6 bg-white dark:bg-gray-900 rounded-lg shadow">
                <h1 className="text-2xl font-bold mb-6">Edit Blog</h1>

                {/* Global Error Messages */}
                {Object.keys(errors).length > 0 && (
                    <div className="p-4 mb-6 text-sm text-red-800 rounded-lg bg-red-50 dark:bg-gray-800 dark:text-red-400">
                        <ul className="list-disc list-inside">
                            {Object.entries(errors).map(([field, message]) => (
                                <li key={field}>{message as string}</li>
                            ))}
                        </ul>
                    </div>
                )}

                <form onSubmit={submit} className="space-y-6">
                    {/* Blog Title */}
                    <div>
                        <label
                            htmlFor="blogTitle"
                            className="text-base font-semibold"
                        >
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
                            <p className="text-red-500 text-sm mt-1">
                                {errors.blogTitle}
                            </p>
                        )}
                    </div>

                    {/* Slug */}
                    <div>
                        <label
                            htmlFor="slug"
                            className="text-base font-semibold"
                        >
                            Slug
                        </label>
                        <input
                            id="slug"
                            name="slug"
                            value={data.slug}
                            onChange={(e) => setData('slug', e.target.value)}
                            placeholder="auto-generated slug"
                            className="mt-2 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:border-gray-700"
                        />
                        {errors.slug && (
                            <p className="text-red-500 text-sm mt-1">
                                {errors.slug}
                            </p>
                        )}
                    </div>

                    {/* Content */}
                    <div>
                        <label
                            htmlFor="content"
                            className="text-base font-semibold"
                        >
                            Content
                        </label>
                        <textarea
                            id="content"
                            name="content"
                            value={data.content}
                            onChange={(e) => setData('content', e.target.value)}
                            placeholder="Write your blog content here..."
                            rows={6}
                            className="mt-2 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:border-gray-700"
                        />
                        {errors.content && (
                            <p className="text-red-500 text-sm mt-1">
                                {errors.content}
                            </p>
                        )}
                    </div>

                    {/* Featured Image */}
                    <div>
                        <label
                            htmlFor="featured_image"
                            className="text-base font-semibold"
                        >
                            Featured Image
                        </label>
                        <input
                            id="featured_image"
                            type="file"
                            accept="image/*"
                            onChange={handleImageChange}
                            className="mt-2 block w-full text-sm text-gray-900 border border-gray-300 rounded-lg cursor-pointer dark:bg-gray-800 dark:border-gray-700"
                        />
                        {preview && (
                            <img
                                src={preview}
                                alt="Preview"
                                className="mt-4 h-40 rounded-md object-cover"
                            />
                        )}
                        {errors.featured_image && (
                            <p className="text-red-500 text-sm mt-1">
                                {errors.featured_image}
                            </p>
                        )}
                    </div>

                    {/* Categories */}
                    <div>
                        <label className="text-base font-semibold">
                            Categories
                        </label>
                        <div className="mt-2 grid grid-cols-2 gap-2">
                            {categories.map((category) => (
                                <label
                                    key={category.id}
                                    className="flex items-center space-x-2"
                                >
                                    <input
                                        type="checkbox"
                                        value={category.id}
                                        checked={data.categories.includes(
                                            category.id
                                        )}
                                        onChange={() =>
                                            handleCategoryChange(category.id)
                                        }
                                        className="rounded border-gray-300 text-blue-600 shadow-sm focus:ring-blue-500"
                                    />
                                    <span>{category.name}</span>
                                </label>
                            ))}
                        </div>
                        {errors.categories && (
                            <p className="text-red-500 text-sm mt-1">
                                {errors.categories}
                            </p>
                        )}
                    </div>

                    <div className="flex justify-end space-x-4">
                        <Link
                            href={route('blogs.index')}
                            className="px-4 py-2 rounded-lg bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600"
                        >
                            Cancel
                        </Link>
                        <button
                            type="submit"
                            disabled={processing}
                            className="px-4 py-2 rounded-lg bg-green-600 hover:bg-green-700 text-white transition disabled:opacity-50"
                        >
                            {processing ? 'Saving...' : 'Update Blog'}
                        </button>
                    </div>
                </form>
            </div>
        </AppLayout>
    );
}
