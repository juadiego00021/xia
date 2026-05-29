<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {

        Schema::create('impuestos', function (Blueprint $table) {
            $table->bigIncrements('id');
            $table->string('clave_sat')->unique();
            $table->string('descripcion');
            $table->decimal('tasa', 5, 4);
            $table->boolean('activo')->default(true);
            $table->timestamps();
            $table->softDeletes();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('impuestos');
    }
};
