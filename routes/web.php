<?php

use App\Http\Controllers\BlogCategoryController;
use App\Http\Controllers\BlogController;
use App\Http\Controllers\RoleController;
use App\Http\Controllers\UserController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('welcome');
})->name('home');



Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', function () {
        return Inertia::render('dashboard');
    })->name('dashboard');

    Route::resource("users", UserController::class)
        ->only(["create", "store"]);
    // ->middleware("permission:users.create");


    Route::resource("users", RoleController::class)
        ->only(["edit", "update"]);
    // ->middleware("permission:users.edit");

    Route::resource("users", RoleController::class)
        ->only(["index", "show"]);
    // ->middleware("permission:users.view|users.create|user.edit|users.delete");

    Route::resource("users", RoleController::class)
        ->only(["destroy"]);
    // ->middleware("permission:users.delete");


    // roles routes
    Route::resource("roles", RoleController::class)
        ->only(["create", "store"]);
    // ->middleware("permission:roles.create");

    Route::resource("roles", RoleController::class)
        ->only(["edit", "update"]);
    // ->middleware("permission:roles.create");

    Route::resource("roles", RoleController::class)
        ->only(["destroy"]);
    // ->middleware("permission:roles.delete");

    Route::resource("roles", RoleController::class)
        ->only(["index", "show"]);
    // ->middleware("permission:roles.view|roles.create|roles.edit|roles.delete");









    // Blogs Routes
    // Show all Blogs
// Blogs routes
    Route::resource('blogs', BlogController::class)
        ->only(['index', 'create', 'store']);

    // Blog Categories routes
    // Route::resource('blog-categories', BlogCategoryController::class)
    //     ->only(['index', 'create', 'store']);
    Route::resource('blog-categories', BlogCategoryController::class);
    Route::get('blog-categories/{id}/edit', [BlogCategoryController::class, 'edit'])->name('blog-categories.edit');
    Route::put('blog-categories/{id}', [BlogCategoryController::class, 'update'])->name('blog-categories.update');
    Route::delete('blog-categories/{id}', [BlogCategoryController::class, 'destroy'])
        ->name('blog-categories.destroy');

    // Edit and update blog
    Route::get('blogs/{blog}/edit', [BlogController::class, 'edit'])->name('blogs.edit');
    Route::put('blogs/{blog}', [BlogController::class, 'update'])->name('blogs.update');
    Route::delete('blogs/{blog}', [BlogController::class, 'destroy'])->name('blogs.destroy');

});

require __DIR__ . '/settings.php';
require __DIR__ . '/auth.php';
