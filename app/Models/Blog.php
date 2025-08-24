<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Blog extends Model
{
    use HasFactory;

    protected $fillable = [
        'blogTitle',
        'slug',
        'content',
        'featured_image',
        'blog_head',
        'blog_footer',
    ];
    public function categories()
    {
        return $this->belongsToMany(
            BlogCategory::class,
            'blog_blog_category', // pivot table
            'blog_id',            // this model's FK
            'blog_category_id'    // related model's FK
        )->withTimestamps(); // automatically fill created_at / updated_at
    }
    public function getFeaturedImageUrlAttribute()
    {
        if (!$this->featured_image) {
            return null;
        }

        return asset('storage/' . $this->featured_image); // assuming you store images in storage/app/public
    }
}
