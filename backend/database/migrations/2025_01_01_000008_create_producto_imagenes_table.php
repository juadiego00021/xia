<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {

        Schema::create('producto_imagenes', function (Blueprint $table) {
            $table->bigIncrements('id');
            $table->foreignId('producto_id')->constrained('productos')->onDelete('cascade');
            $table->string('url');
            $table->integer('orden');
            $table->boolean('activo')->default(true);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('producto_imagenes');
    }
};
