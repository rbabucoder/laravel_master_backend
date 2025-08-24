<?php

namespace App\Http\Controllers;
use App\Models\Blog;
use App\Models\BlogCategory;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;

class BlogController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $blogs = Blog::with('categories')->latest()->get(); // always fresh
        return Inertia::render('Blogs/Index', ['blogsData' => $blogs]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        $categories = BlogCategory::all();
        return Inertia::render('Blogs/Create', ['categories' => $categories]);
    }




    /**
     * Store a newly created resource in storage.
     */


    // public function store(Request $request)
    // {
    //     $validated = $request->validate([
    //         'blogTitle' => 'required|string|max:255',
    //         'slug' => 'required|string|max:255|unique:blogs,slug',
    //         'content' => 'nullable|string',
    //         'featuredImage' => 'nullable|image|mimes:jpeg,png,jpg,gif,webp|max:2048',
    //         'category_ids' => 'nullable|array',          // match Create.tsx
    //         'category_ids.*' => 'exists:blog_categories,id',
    //     ]);

    //     $imagePath = null;
    //     if ($request->hasFile('featuredImage')) {
    //         $imagePath = $request->file('featuredImage')->store('featured_images', 'public');
    //     }

    //     $blog = Blog::create([
    //         'blogTitle' => $validated['blogTitle'],
    //         'slug' => $validated['slug'],
    //         'content' => $validated['content'] ?? '',
    //         'featured_image' => $imagePath,
    //     ]);

    //     if (!empty($validated['category_ids'])) {
    //         $blog->categories()->attach($validated['category_ids']); // use the same name
    //     }

    //     return to_route('blogs.index')->with('success', 'Blog created successfully!');
    // }

public function store(Request $request)
{
    $validated = $request->validate([
        'blogTitle' => 'required|string|max:255',
        'slug' => 'required|string|max:255|unique:blogs,slug',
        'content' => 'nullable|string',
        'blog_head' => 'nullable|string',
        'blog_footer' => 'nullable|string',
        'featuredImage' => 'nullable|image|mimes:jpeg,png,jpg,gif,webp|max:2048',
        'category_ids' => 'nullable|array',
        'category_ids.*' => 'exists:blog_categories,id',
    ]);

    $imagePath = null;
    if ($request->hasFile('featuredImage')) {
        $imagePath = $request->file('featuredImage')->store('featured_images', 'public');
    }

    $blog = Blog::create([
        'blogTitle' => $validated['blogTitle'],
        'slug' => $validated['slug'],
        'content' => $validated['content'] ?? '',
        'blog_head' => $validated['blog_head'] ?? '',
        'blog_footer' => $validated['blog_footer'] ?? '',
        'featured_image' => $imagePath,
    ]);

    if (!empty($validated['category_ids'])) {
        $blog->categories()->attach($validated['category_ids']);
    }

    return to_route('blogs.index')->with('success', 'Blog created successfully!');
}


    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Blog $blog)
    {
        $blogCategories = BlogCategory::all();

        // Pass blog and categories to Inertia page
        return Inertia::render('Blogs/Edit', [
            'blogData' => $blog->load('categories'), // eager load categories
            'categories' => $blogCategories,
        ]);

    }
public function update(Request $request, Blog $blog)
{
    $validated = $request->validate([
        'blogTitle' => 'required|string|max:255',
        'slug' => 'required|string|max:255|unique:blogs,slug,' . $blog->id,
        'content' => 'nullable|string',
        'blog_head' => 'nullable|string',
        'blog_footer' => 'nullable|string',
        'featuredImage' => 'nullable|image|mimes:jpg,jpeg,webp,png,gif|max:2048',
        'category_ids' => 'array',
        'category_ids.*' => 'exists:blog_categories,id',
    ]);

    if ($request->hasFile('featuredImage')) {
        if ($blog->featured_image && Storage::disk('public')->exists($blog->featured_image)) {
            Storage::disk('public')->delete($blog->featured_image);
        }

        $path = $request->file('featuredImage')->store('featured_images', 'public');
        $validated['featured_image'] = $path;
    } else {
        unset($validated['featuredImage']);
    }

    $blog->update([
        'blogTitle' => $validated['blogTitle'],
        'slug' => $validated['slug'],
        'content' => $validated['content'] ?? $blog->content,
        'blog_head' => $validated['blog_head'] ?? $blog->blog_head,
        'blog_footer' => $validated['blog_footer'] ?? $blog->blog_footer,
        'featured_image' => $validated['featured_image'] ?? $blog->featured_image,
    ]);

    if (isset($validated['category_ids'])) {
        $blog->categories()->sync($validated['category_ids']);
    }

    return redirect()->route('blogs.index')->with('success', 'Blog updated successfully!');
}

    /**
     * Update the specified resource in storage.
     */
    // public function update(Request $request, Blog $blog)
    // {
    //     // 1. Validate
    //     $validated = $request->validate([
    //         'blogTitle' => 'required|string|max:255',
    //         'slug' => 'required|string|max:255|unique:blogs,slug,' . $blog->id,
    //         'content' => 'nullable|string',
    //         'featuredImage' => 'nullable|image|mimes:jpg,jpeg,webp,png,gif|max:2048',
    //         'category_ids' => 'array',
    //         'category_ids.*' => 'exists:blog_categories,id',
    //     ]);

    //     // 2. Handle Image Upload
    //     if ($request->hasFile('featuredImage')) {
    //         // delete old if exists
    //         if ($blog->featured_image && Storage::disk('public')->exists($blog->featured_image)) {
    //             Storage::disk('public')->delete($blog->featured_image);
    //         }

    //         $path = $request->file('featuredImage')->store('featured_images', 'public');
    //         $validated['featured_image'] = $path;
    //     } else {
    //         unset($validated['featuredImage']); // don't overwrite with null
    //     }

    //     // 3. Update blog (map field names)
    //     $blog->update([
    //         'blogTitle' => $validated['blogTitle'],
    //         'slug' => $validated['slug'],
    //         'content' => $validated['content'] ?? $blog->content,
    //         'featured_image' => $validated['featured_image'] ?? $blog->featured_image,
    //     ]);

    //     // 4. Sync categories in pivot
    //     if (isset($validated['category_ids'])) {
    //         $blog->categories()->sync($validated['category_ids']);
    //     }

    //     // 5. Redirect back with success
    //     return redirect()->route('blogs.index')->with('success', 'Blog updated successfully!');
    // }






    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $blog = Blog::findOrFail($id);

        // 1. Delete featured image if exists
        if ($blog->featured_image && Storage::disk('public')->exists($blog->featured_image)) {
            Storage::disk('public')->delete($blog->featured_image);
        }

        // 2. Detach related categories (pivot cleanup)
        $blog->categories()->detach();

        // 3. Delete the blog
        $blog->delete();

        // 4. Redirect with success
        return redirect()->route('blogs.index')->with('success', 'Blog deleted successfully!');
    }
}
