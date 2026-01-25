<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        // Add fields to items table
        Schema::table('items', function (Blueprint $table) {
            $table->string('sku')->nullable()->unique()->after('name');
            $table->decimal('replacement_cost', 10, 2)->nullable()->after('rental_price_per_day');
            $table->integer('min_quantity')->default(1)->after('quantity_available');
        });

        // Add fields to rentals table
        Schema::table('rentals', function (Blueprint $table) {
            $table->string('rental_location')->nullable()->after('rental_code');
            $table->string('return_location')->nullable()->after('rental_location');
            $table->dateTime('actual_pickup_time')->nullable()->after('return_actual_date');
            $table->dateTime('actual_return_time')->nullable()->after('actual_pickup_time');
        });

        // Add fields to inventory_movements table
        Schema::table('inventory_movements', function (Blueprint $table) {
            $table->foreignId('user_id')->nullable()->after('item_id')->constrained()->nullOnDelete();
            $table->string('related_table')->nullable()->after('notes');
            $table->unsignedBigInteger('related_id')->nullable()->after('related_table');
        });

        // Add fields to reservations table
        Schema::table('reservations', function (Blueprint $table) {
            $table->integer('quantity_confirmed')->default(0)->after('quantity');
            $table->text('notes')->nullable()->after('quantity_confirmed');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('items', function (Blueprint $table) {
            $table->dropUnique(['sku']);
            $table->dropColumn(['sku', 'replacement_cost', 'min_quantity']);
        });

        Schema::table('rentals', function (Blueprint $table) {
            $table->dropColumn(['rental_location', 'return_location', 'actual_pickup_time', 'actual_return_time']);
        });

        Schema::table('inventory_movements', function (Blueprint $table) {
            $table->dropForeign(['user_id']);
            $table->dropColumn(['user_id', 'related_table', 'related_id']);
        });

        Schema::table('reservations', function (Blueprint $table) {
            $table->dropColumn(['quantity_confirmed', 'notes']);
        });
    }
};
