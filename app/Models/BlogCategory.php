<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class BlogCategory extends Model
{
    use HasFactory;

    protected $fillable = [
        'name',
        'slug',
        'description'
    ];

    // Relationship with blogs
    public function blogs()
    {
        return $this->belongsToMany(
            Blog::class,
            'blog_blog_category',
            'blog_category_id', // this model's FK
            'blog_id'           // related model's FK
        )->withTimestamps();
    }
}
