import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link, useForm } from '@inertiajs/react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'User Edit',
        href: '/users',
    },
];

export default function Edit({ user, userRoles, roles }) {
    const { data, setData, errors, put } = useForm({
        name: user.name || '',
        email: user.email || '',
        password: "",
        roles: userRoles || []
    });

    function submit(e) {
        e.preventDefault();
        put(route('users.update', user.id));
    }


    function handleCheckboxChange(roleName, checked) {

        if (checked) {
            setData("roles", [...data.roles, roleName]);
        } else {
            setData("roles", data.roles.filter(name => name !== roleName));
        }
    }

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="User Edit" />

            <div className='p-3'>
                <Link
                    href={route('users.index')}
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
                            placeholder="Enter your name"
                            className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-base shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        />
                        {errors.name && (
                            <p className="text-red-500 text-sm mt-1">{errors.name}</p>
                        )}
                    </div>

                    {/* Email Field */}
                    <div className="grid gap-2">
                        <label
                            htmlFor="email"
                            className="text-sm font-medium"
                        >
                            Email:
                        </label>
                        <input
                            id="email"
                            name="email"
                            type="email"
                            value={data.email}
                            onChange={(e) => setData('email', e.target.value)}
                            placeholder="Enter your email"
                            className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-base shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        />
                        {errors.email && (
                            <p className="text-red-500 text-sm mt-1">{errors.email}</p>
                        )}
                    </div>

                    {/* Password Field */}
                    <div className="grid gap-2">
                        <label
                            htmlFor="password"
                            className="text-sm font-medium"
                        >
                            Password:
                        </label>
                        <input
                            id="password"
                            name="password"
                            type="password"
                            value={data.password}
                            onChange={(e) => setData('password', e.target.value)}
                            placeholder="Enter your password"
                            className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-base shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        />
                        {errors.password && (
                            <p className="text-red-500 text-sm mt-1">{errors.password}</p>
                        )}
                    </div>

                    <div className="grid gap-2">
                        <label
                            htmlFor="roles"
                            className="text-sm font-medium, Permission"
                        >
                            Role:
                        </label>
                        {roles.map((role) =>
                            <label key={role} className="flex items-center space-x-2">
                                <input
                                    type="checkbox"
                                    value={role}
                                    checked={data.roles.includes(role)}
                                    onChange={(e) => handleCheckboxChange(role, e.target.checked)}
                                    id={role}
                                    className="h-5 w-5 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
                                />
                                <span className="text-gray-800 capitalize">{role}</span>
                            </label>
                        )}

                        {errors.roles && (
                            <p className="text-red-500 text-sm mt-1">{errors.roles}</p>
                        )}
                    </div>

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
