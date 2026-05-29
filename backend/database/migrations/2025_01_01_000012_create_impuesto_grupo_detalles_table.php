<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {

        Schema::create('impuesto_grupo_detalles', function (Blueprint $table) {
            $table->bigIncrements('id');
            $table->foreignId('impuesto_gpo_id')->constrained('impuesto_grupos')->onDelete('cascade');
            $table->foreignId('impuesto_id')->constrained('impuestos')->onDelete('cascade');
            $table->timestamps();

            $table->unique(['impuesto_gpo_id', 'impuesto_id']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('impuesto_grupo_detalles');
    }
};
