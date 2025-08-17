import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link, useForm } from '@inertiajs/react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Create Blog Category',
        href: route('blog-categories.create'),
    },
];

export default function Create() {
    const { data, setData, post, errors } = useForm({
        name: '',  // Blog Category Name
        slug: '',                // Auto-generated slug
        description: '',         // Optional description
    });

    // Function to generate slug from category name
    function generateSlug(text: string) {
        return text
            .toLowerCase()
            .trim()
            .replace(/[^a-z0-9\s-]/g, '') // remove special chars
            .replace(/\s+/g, '-') // spaces to dashes
            .replace(/-+/g, '-'); // remove multiple dashes
    }

    function handleCategoryNameChange(e: React.ChangeEvent<HTMLInputElement>) {
        const value = e.target.value;
        setData('name', value);

        // only auto-generate slug if it's not manually changed
        if (!data.slug || data.slug === generateSlug(data.name)) {
            setData('slug', generateSlug(value));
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
                    {/* Blog Category Name */}
                    <div className="grid gap-2">
                        <label htmlFor="name" className="text-xl font-medium">
                            Blog Category Name:
                        </label>
                        <input
                            id="name"
                            name="name"
                            placeholder="Enter blog category name"
                            value={data.name}
                            onChange={handleCategoryNameChange}
                            className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-base shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        />
                        {errors.name && (
                            <p className="text-red-500 text-sm mt-1">{errors.name}</p>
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
                        {errors.slug && (
                            <p className="text-red-500 text-sm mt-1">{errors.slug}</p>
                        )}
                    </div>

                    {/* Description */}
                    <div className="grid gap-2">
                        <label htmlFor="description" className="text-xl font-medium">
                            Blog Category Description (Optional):
                        </label>
                        <textarea
                            id="description"
                            name="description"
                            placeholder="Enter description (optional)"
                            value={data.description}
                            onChange={handleDescriptionChange}
                            className="mt-1 block w-full h-64 rounded-md border border-gray-300 px-3 py-2 text-base shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none font-mono dark:bg-gray-900 dark:text-gray-100"
                        />
                        {errors.description && (
                            <p className="text-red-500 text-sm mt-1">{errors.description}</p>
                        )}
                    </div>

                    <button
                        type="submit"
                        className="bg-green-600 hover:bg-green-700 text-white font-medium py-2 px-4 rounded-md transition"
                    >
                        Submit
                    </button>
                </form>
            </div>
        </AppLayout>
    );
}
