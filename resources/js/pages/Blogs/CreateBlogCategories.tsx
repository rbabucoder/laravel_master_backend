import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link, useForm } from '@inertiajs/react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Blog Categories',
        href: '/blog-categories.create',
    },
];

export default function CreateBlogCategories() {
    // Form fields for Blog Category
    const { data, setData, post, errors } = useForm<{
        categoryName: string;
        slug: string;
        description: string;
    }>({
        categoryName: '',
        slug: '',
        description: '',
    });

    // Generate slug from name
    function generateSlug(text: string) {
        return text
            .toLowerCase()
            .trim()
            .replace(/[^a-z0-9\s-]/g, '') // remove special chars
            .replace(/\s+/g, '-') // spaces to dashes
            .replace(/-+/g, '-'); // remove multiple dashes
    }

    function handleNameChange(e: React.ChangeEvent<HTMLInputElement>) {
        const name = e.target.value;
        setData('categoryName', name);

        if (!data.slug || data.slug === generateSlug(data.categoryName)) {
            setData('slug', generateSlug(name));
        }
    }

    function handleSlugChange(e: React.ChangeEvent<HTMLInputElement>) {
        setData('slug', generateSlug(e.target.value));
    }

    function handleDescriptionChange(e: React.ChangeEvent<HTMLTextAreaElement>) {
        setData('description', e.target.value);
    }

    function submit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        post(route('blog-categories.store'));
    }

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Create Blog Category" />

            <div className="p-3">
                <Link
                    href={route('blog-categories.index')}
                    className="cursor-pointer px-3 py-2 text-xs font-medium text-white bg-blue-700 rounded-lg"
                >
                    Back
                </Link>

                <form onSubmit={submit} className="space-y-6 mt-4">
                    {/* Category Name */}
                    <div className="grid gap-2">
                        <label htmlFor="categoryName" className="text-xl font-medium">
                            Category Name:
                        </label>
                        <input
                            id="categoryName"
                            name="categoryName"
                            placeholder="Enter category name"
                            value={data.categoryName}
                            onChange={handleNameChange}
                            className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-base shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        />
                        {errors.categoryName && (
                            <p className="text-red-500 text-sm mt-1">{errors.categoryName}</p>
                        )}
                    </div>

                    {/* Slug */}
                    <div className="grid gap-2">
                        <label htmlFor="slug" className="text-xl font-medium">
                            Slug:
                        </label>
                        <input
                            id="slug"
                            name="slug"
                            placeholder="Auto-generated slug"
                            value={data.slug}
                            onChange={handleSlugChange}
                            className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-base shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        />
                        {errors.slug && <p className="text-red-500 text-sm mt-1">{errors.slug}</p>}
                    </div>

                    {/* Description */}
                    <div className="grid gap-2">
                        <label htmlFor="description" className="text-xl font-medium">
                            Description (Optional):
                        </label>
                        <textarea
                            id="description"
                            name="description"
                            placeholder="Enter category description"
                            value={data.description}
                            onChange={handleDescriptionChange}
                            className="mt-1 block w-full h-32 rounded-md border border-gray-300 px-3 py-2 text-base shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
                        ></textarea>
                        {errors.description && (
                            <p className="text-red-500 text-sm mt-1">{errors.description}</p>
                        )}
                    </div>

                    {/* Submit button */}
                    <button
                        type="submit"
                        className="bg-green-600 hover:bg-green-700 text-white font-medium py-2 px-4 rounded-md transition"
                    >
                        Create Category
                    </button>
                </form>
            </div>
        </AppLayout>
    );
}
