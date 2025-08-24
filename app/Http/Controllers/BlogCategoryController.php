<?php

namespace App\Http\Controllers;

use App\Models\BlogCategory;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Str;

class BlogCategoryController extends Controller
{
    /**
     * Display a listing of blog categories.
     */
    public function index()
    {
        $categories = BlogCategory::latest()->get();

        return Inertia::render('BlogCategories/Index', [
            'blogCategoriesData' => $categories,
        ]);
    }

    /**
     * Show the form for creating a new blog category.
     */
    public function create()
    {
        return Inertia::render('BlogCategories/Create');
    }

    /**
     * Store a newly created blog category in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'name'        => 'required|string|max:255|unique:blog_categories,name',
            'description' => 'nullable|string',
        ]);

        BlogCategory::create([
            'name'        => $validated['name'],
            'slug'        => Str::slug($validated['name']),
            'description' => $validated['description'] ?? null,
        ]);

        return redirect()->route('blog-categories.index')->with('success', 'Blog category created successfully.');
    }

    /**
     * Show the form for editing the specified blog category.
     */
    public function edit(BlogCategory $blogCategory)
    {
        return Inertia::render('BlogCategories/Edit', [
            'category' => $blogCategory,
        ]);
    }

    /**
     * Update the specified blog category in storage.
     */
    public function update(Request $request, BlogCategory $blogCategory)
    {
        $validated = $request->validate([
            'name'        => 'required|string|max:255|unique:blog_categories,name,' . $blogCategory->id,
            'description' => 'nullable|string',
        ]);

        $blogCategory->update([
            'name'        => $validated['name'],
            'slug'        => Str::slug($validated['name']),
            'description' => $validated['description'] ?? null,
        ]);

        return redirect()->route('blog-categories.index')->with('success', 'Blog category updated successfully.');
    }

    /**
     * Remove the specified blog category from storage.
     */
    public function destroy(BlogCategory $blogCategory)
    {
        $blogCategory->delete();

        return redirect()->route('blog-categories.index')->with('success', 'Blog category deleted successfully.');
    }
}
