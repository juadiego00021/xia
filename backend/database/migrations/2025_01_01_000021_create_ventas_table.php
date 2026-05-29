<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {

        Schema::create('ventas', function (Blueprint $table) {
            $table->bigIncrements('id');
            $table->string('folio')->unique();
            $table->foreignId('cliente_id')->nullable()->constrained('clientes');
            $table->foreignId('user_id')->constrained('users');
            $table->foreignId('almacen_id')->constrained('almacenes');
            $table->decimal('subtotal', 10, 2);
            $table->decimal('impuesto_total', 10, 2)->default(0);
            $table->decimal('total', 10, 2);
            $table->string('forma_pago');
            $table->string('estatus')->default('COMPLETADA');
            $table->date('fecha')->default(DB::raw('(CURDATE())'));
            $table->timestamps();
            $table->softDeletes();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('ventas');
    }
};
