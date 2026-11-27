<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Review extends Model
{
    use HasFactory;

    protected $fillable = ['name', 'message', 'rating', 'ip', 'created_at', 'is_published'];

    protected $casts = [
        'is_published' => 'boolean',
    ];
}
