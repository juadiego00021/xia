<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {

        Schema::create('inventarios', function (Blueprint $table) {
            $table->bigIncrements('id');
            $table->foreignId('almacen_id')->constrained('almacenes');
            $table->foreignId('producto_id')->constrained('productos');
            $table->decimal('stock_actual', 10, 2)->default(0);
            $table->decimal('stock_minimo', 10, 2);
            $table->decimal('stock_maximo', 10, 2);
            $table->timestamps();

            $table->unique(['almacen_id', 'producto_id']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('inventarios');
    }
};
