import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { BlogCategory } from '@/types/blog';
import { Head, Link, useForm } from '@inertiajs/react';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Blog Categories', href: '/blog-categories' },
    { title: 'Edit Category', href: '#' },
];

interface EditCategoryProps {
    category: BlogCategory;
}

export default function Edit({ category }: EditCategoryProps) {
    const { data, setData, errors, processing, post } = useForm({
        name: category.name || '',
        slug: category.slug || '',
        description: category.description || '',
        _method: 'PUT', // spoof PUT request
    });

    const generateSlug = (title: string) =>
        title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');

    const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const name = e.target.value;
        setData('name', name);
        setData('slug', generateSlug(name));
    };

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        post(route('blog-categories.update', category.id));
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Edit Blog Category" />

            <div className="p-6">
                <div className="flex justify-between items-center mb-6">
                    <Link
                        href={route('blog-categories.index')}
                        className="px-3 py-2 text-sm font-medium text-white bg-blue-700 rounded-lg hover:bg-blue-800"
                    >
                        Back
                    </Link>
                </div>

                <div className="bg-white dark:bg-gray-900 shadow rounded-xl p-6 max-w-2xl mx-auto">
                    <form onSubmit={submit} className="space-y-6">
                        {/* Category Name */}
                        <div>
                            <label htmlFor="name" className="text-base font-semibold">
                                Category Name
                            </label>
                            <input
                                id="name"
                                name="name"
                                value={data.name}
                                onChange={handleNameChange}
                                placeholder="Enter category name"
                                className="mt-2 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:border-gray-700"
                            />
                            {errors.name && (
                                <p className="text-red-500 text-sm mt-1">{errors.name}</p>
                            )}
                        </div>

                        {/* Slug */}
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

                        {/* Description */}
                        <div>
                            <label htmlFor="description" className="text-base font-semibold">
                                Description
                            </label>
                            <textarea
                                id="description"
                                name="description"
                                value={data.description || ''}
                                onChange={(e) => setData('description', e.target.value)}
                                placeholder="Enter category description..."
                                className="mt-2 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm resize-y focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:border-gray-700"
                            />
                            {errors.description && (
                                <p className="text-red-500 text-sm mt-1">{errors.description}</p>
                            )}
                        </div>

                        <button
                            type="submit"
                            disabled={processing}
                            className="bg-green-600 hover:bg-green-700 text-white font-medium py-2 px-4 rounded-lg transition disabled:opacity-50"
                        >
                            {processing ? 'Saving...' : 'Update Category'}
                        </button>
                    </form>
                </div>
            </div>
        </AppLayout>
    );
}
