
import AppLayout from '@/layouts/app-layout';
import { can } from '@/lib/cat';
import { type BreadcrumbItem } from '@/types';
import { Head, Link, router } from '@inertiajs/react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Users',
        href: '/users',
    },
];

export default function Index({ users }) {

    function handleDelete(id) {
        if (confirm("Are You Sure you want to remove this?")) {
            router.delete(route('users.destroy', id));
        }
    }

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Users" />

            <div className='p-3'>
                {can('users.view') &&
                    <Link href={route('users.create')} className='cursor-pointer px-3 py-2 text-xs font-medium text-white bg-green-700 rounded-lg hover:bg-green-800 focus:ring-4 focus:outline-none focus:ring-green-300'>Create</Link>
                }
                <div className="overflow-x- mt-3">
                    <table className='w-full text-sm text-left rtl:text-right text-gray-500'>
                        <thead className='text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700'>
                            <tr>
                                <th scope='col' className='px-6 py-3'>ID</th>
                                <th scope='col' className='px-6 py-3'>Name</th>
                                <th scope='col' className='px-6 py-3'>Email</th>
                                <th scope='col' className='px-6 py-3'>Roles</th>
                                <th scope='col' className='px-6 py-3'>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {
                                users.map(({ id, name, email, roles }) =>
                                    <tr className='odd:bg-white odd:dark:bg-gray-900 even:bg-gray-50'>
                                        <td className='px-6 py-2 font-medium text-gray-900 dark:text-white'>{id}</td>
                                        <td className='px-6 py-2 text-gray-600 dark:text-gray-300'>{name}</td>
                                        <td className='px-6 py-2 text-gray-600 dark:text-gray-300'>{email}</td>
                                        <td className='px-6 py-2 text-gray-600 dark:text-gray-300'>
                                            {roles.map((role) =>
                                                <span key="1" className="mr-1 bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded dark:bg-green-900 dark:text-green-300">
                                                    {role.name}
                                                </span>
                                            )}

                                        </td>
                                        <td className='px-6 py-2 flex gap-2.5'>
                                            <Link href={route('users.show', id)} className="cursor-pointer px-3 py-2 text-xs font-medium text-white bg-gray-700 rounded-lg hover:bg-gray-800 focus:ring-4 focus:outline-none focus:ring-green-300">
                                                Show
                                            </Link>
                                            {/* {
                                                can('user.edit') && */}
                                                <Link href={route('users.edit', id)} className="cursor-pointer px-3 py-2 text-xs font-medium text-white bg-blue-700 rounded-lg hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-green-300">
                                                    Edit
                                                </Link>
                                            {/* // } */}
                                            <button onClick={() => handleDelete(id)} className="cursor-pointer px-3 py-2 text-xs font-medium text-white bg-red-700 rounded-lg hover:bg-red-800 focus:ring-4 focus:outline-none focus:ring-red-300">
                                                Delete
                                            </button>
                                        </td>
                                    </tr>
                                )
                            }



                        </tbody>
                    </table>
                </div>
            </div>
        </AppLayout>
    );
}
