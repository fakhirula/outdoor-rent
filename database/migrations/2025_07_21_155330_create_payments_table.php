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
        Schema::create('payments', function (Blueprint $table) {
            $table->id();
            $table->uuid('uuid')->unique();
            $table->foreignId('rental_id')->constrained()->onDelete('cascade');
            // Allow nulls so FK can set null on delete
            $table->foreignId('bank_account_id')
                ->nullable()
                ->constrained()
                ->nullOnDelete();
            $table->string('method');
            $table->decimal('amount_paid', 10, 2);
            $table->string('proof_of_payment')->nullable();
            $table->string('payment_reference')->nullable();
            $table->dateTime('paid_at')->nullable();
            $table->enum('status', ['pending', 'confirmed', 'rejected']);
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('payments');
    }
};
