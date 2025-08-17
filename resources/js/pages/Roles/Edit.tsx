import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link, useForm } from '@inertiajs/react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Roles Edit',
        href: '/Roles',
    },
];

export default function Edit({ role, permissions, rolePermissions }) {
    const { data, setData, errors, put } = useForm({
        name: role.name || "",
        permissions: rolePermissions || []
    });

    function submit(e) {
        e.preventDefault();
        put(route('roles.update', role.id));
    }
    function handleCheckboxChange(permissionName, checked) {
        if (checked) {
            setData("permissions", [...data.permissions, permissionName]);
        } else {
            setData("permissions", data.permissions.filter(name => name !== permissionName));
        }
    }

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Roles Create" />

            <div className='p-3'>
                <Link
                    href={route('roles.index')}
                    className='cursor-pointer px-3 py-2 text-xs font-medium text-white bg-blue-700 rounded-lg'
                >
                    Back
                </Link>

                <form onSubmit={submit} className="space-y-6 mt-4 max-w-md mx-auto">

                    {/* Name Field */}
                    <div className="grid gap-2">
                        <label
                            htmlFor="name"
                            className="text-sm font-medium"
                        >
                            Name:
                        </label>
                        <input
                            id="name"
                            name="name"
                            value={data.name}
                            onChange={(e) => setData('name', e.target.value)}
                            placeholder="Enter your Role"
                            className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-base shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        />
                        {errors.name && (
                            <p className="text-red-500 text-sm mt-1">{errors.name}</p>
                        )}
                    </div>

                    <div className="grid gap-2">
                        <label
                            htmlFor="permissions"
                            className="text-sm font-medium, Permission"
                        >
                            Permission:
                        </label>
                        {permissions.map((permission) =>
                            <label key={permission} className="flex items-center space-x-2">
                                <input
                                    type="checkbox"
                                    value={permission}
                                    checked={data.permissions.includes(permission)}
                                    onChange={(e) => handleCheckboxChange(permission, e.target.checked)}
                                    id={permission}
                                    className="h-5 w-5 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
                                />
                                <span className="text-gray-800 capitalize">{permission}</span>
                            </label>
                        )}

                        {errors.permissions && (
                            <p className="text-red-500 text-sm mt-1">{errors.permissions}</p>
                        )}
                    </div>


                    {/* Password Field */}


                    {/* Submit Button */}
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
