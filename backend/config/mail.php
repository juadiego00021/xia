<?php

return [

    'default' => env('MAIL_MAILER', 'log'),

    'mailers' => [
        'log' => [
            'transport' => 'log',
        ],
    ],

    'from' => [
        'address' => env('MAIL_FROM_ADDRESS', 'noreply@xia.com'),
        'name' => env('MAIL_FROM_NAME', 'XIA'),
    ],

];
