<?php

return [

    'default' => env('FILESYSTEM_DISK', 'local'),

    'disks' => [
        'local' => [
            'driver' => 'local',
            'root' => storage_path('app/private'),
            'serve' => true,
            'throw' => false,
        ],
        'public' => [
            'driver' => 'local',
            'root' => storage_path('app/public'),
            'url' => env('APP_URL').'/storage',
            'visibility' => 'public',
        ],
        'productos' => [
            'driver' => 'local',
            'root' => storage_path('app/public/productos'),
            'url' => env('APP_URL').'/storage/productos',
            'visibility' => 'public',
        ],
    ],

];
