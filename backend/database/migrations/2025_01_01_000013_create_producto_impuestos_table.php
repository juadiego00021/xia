<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {

        Schema::create('producto_impuestos', function (Blueprint $table) {
            $table->bigIncrements('id');
            $table->foreignId('producto_id')->constrained('productos')->onDelete('cascade');
            $table->foreignId('impuesto_id')->constrained('impuestos')->onDelete('cascade');
            $table->timestamps();

            $table->unique(['producto_id', 'impuesto_id']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('producto_impuestos');
    }
};
