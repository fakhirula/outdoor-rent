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
        Schema::create('rentals', function (Blueprint $table) {
            $table->id();
            $table->uuid('uuid')->unique();
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
            $table->string('rental_code')->unique();
            $table->date('rental_date');
            $table->date('return_due_date');
            $table->date('return_actual_date')->nullable();
            $table->decimal('discount_total', 10, 2)->default(0);
            $table->decimal('grand_total', 10, 2);
            $table->enum('status', ['unpaid', 'pending', 'confirmed', 'ongoing', 'completed', 'returned', 'late', 'cancelled']);
            $table->decimal('total_price', 10, 2);
            $table->enum('payment_status', ['unpaid', 'paid', 'failed']);
            $table->decimal('security_deposit', 10, 2)->default(0);
            $table->string('deposit_status')->default('unpaid');
            $table->decimal('late_fee_rate', 5, 2)->default(0);
            $table->decimal('late_fee_amount', 10, 2)->default(0);
            $table->decimal('damage_fee_amount', 10, 2)->default(0);
            $table->dateTime('payment_due_at')->nullable();
            $table->text('notes')->nullable();
            $table->index(['rental_date', 'return_due_date']);
            $table->softDeletes();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('rentals');
    }
};
