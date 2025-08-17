<?php

namespace App\Http\Controllers;
use App\Models\Blog;
use App\Models\BlogCategory;
use Illuminate\Http\Request;
use Inertia\Inertia;

class BlogController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $blogs = Blog::with('categories')->get();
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


    public function store(Request $request)
    {
        $validated = $request->validate([
            'blogTitle' => 'required|string|max:255',
            'slug' => 'required|string|max:255|unique:blogs,slug',
            'content' => 'nullable|string',
            'featuredImage' => 'nullable|image|mimes:jpeg,png,jpg,gif,webp|max:2048',
            'category_ids' => 'nullable|array',          // match Create.tsx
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
            'featured_image' => $imagePath,
        ]);

        if (!empty($validated['category_ids'])) {
            $blog->categories()->attach($validated['category_ids']); // use the same name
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
    public function edit(string $id)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        //
    }
}
