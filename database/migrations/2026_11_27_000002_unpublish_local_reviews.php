<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (! Schema::hasTable('reviews') || ! Schema::hasColumn('reviews', 'is_published')) {
            return;
        }

        DB::table('reviews')->update(['is_published' => false]);
    }

    public function down(): void
    {
        // Local rows stay hidden. The public list comes from Google.
    }
};
