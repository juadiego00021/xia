<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {

        Schema::create('productos', function (Blueprint $table) {
            $table->bigIncrements('id');
            $table->string('sku')->unique();
            $table->string('codigo_barras')->nullable()->index();
            $table->string('descripcion');
            $table->foreignId('marca_id')->constrained('marcas');
            $table->foreignId('fabricante_id')->constrained('fabricantes');
            $table->foreignId('segmento_id')->constrained('segmentos');
            $table->foreignId('presentacion_id')->constrained('presentaciones');
            $table->foreignId('unidad_id')->constrained('unidades');
            $table->foreignId('sub_unidad_id')->nullable()->constrained('sub_unidades');
            $table->decimal('precio_compra', 10, 2);
            $table->decimal('precio_venta', 10, 2);
            $table->decimal('stock_minimo', 10, 2);
            $table->decimal('stock_maximo', 10, 2);
            $table->decimal('iva', 5, 2)->default(0);
            $table->decimal('ieps', 5, 2)->default(0);
            $table->boolean('activo')->default(true);
            $table->timestamps();
            $table->softDeletes();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('productos');
    }
};
