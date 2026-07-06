<?php

// namespace App\Http;

// use Illuminate\Foundation\Http\Kernel as HttpKernel;

// class Kernel extends HttpKernel
// {
//     protected $middleware = [
//         \Illuminate\Foundation\Http\Middleware\CheckForMaintenanceMode::class,
//         \Illuminate\Http\Middleware\TrustProxies::class,
//         \Illuminate\Http\Middleware\HandleCors::class,
//         \Illuminate\Foundation\Http\Middleware\ValidatePostSize::class,
//         // \App\Http\Middleware\PreventRequestsDuringMaintenance::class,
//         \Illuminate\Foundation\Http\Middleware\ConvertEmptyStringsToNull::class,
//     ];

//     protected $middlewareGroups = [
//         'web' => [
//             \Illuminate\Cookie\Middleware\EncryptCookies::class,
//             \Illuminate\Cookie\Middleware\AddQueuedCookiesToResponse::class,
//             \Illuminate\Session\Middleware\StartSession::class,
//             \Illuminate\View\Middleware\ShareErrorsFromSession::class,
//             \Illuminate\Foundation\Http\Middleware\ValidateCsrfToken::class,
//             \Illuminate\Routing\Middleware\SubstituteBindings::class,
//         ],
//         'api' => [
//             \Illuminate\Http\Middleware\HandleCors::class,
//             \Laravel\Sanctum\Http\Middleware\EnsureFrontendRequestsAreStateful::class,
//             \Illuminate\Routing\Middleware\ThrottleRequests::class.':api',
//             \Illuminate\Routing\Middleware\SubstituteBindings::class,
            
//         ],
//     ];

//     protected $middlewareAliases = [
//         'auth' => \Illuminate\Auth\Middleware\Authenticate::class,
//         'bindings' => \Illuminate\Routing\Middleware\SubstituteBindings::class,
//         'verified' => \Illuminate\Auth\Middleware\EnsureEmailIsVerified::class,
//     ];
// }


// namespace App\Http;

// use Illuminate\Foundation\Http\Kernel as HttpKernel;

// class Kernel extends HttpKernel
// {
//     protected $middleware = [
//         \Illuminate\Foundation\Http\Middleware\CheckForMaintenanceMode::class,
//         \Illuminate\Http\Middleware\TrustProxies::class,
//         \Illuminate\Http\Middleware\HandleCors::class,
//         \Illuminate\Foundation\Http\Middleware\ValidatePostSize::class,
//         \Illuminate\Foundation\Http\Middleware\ConvertEmptyStringsToNull::class,
//     ];

//     protected $middlewareGroups = [
//         'web' => [
//             \Illuminate\Cookie\Middleware\EncryptCookies::class,
//             \Illuminate\Cookie\Middleware\AddQueuedCookiesToResponse::class,
//             \Illuminate\Session\Middleware\StartSession::class,
//             \Illuminate\View\Middleware\ShareErrorsFromSession::class,
//             \Illuminate\Foundation\Http\Middleware\ValidateCsrfToken::class,
//             \Illuminate\Routing\Middleware\SubstituteBindings::class,
//         ],

//         'api' => [
//             \Illuminate\Http\Middleware\HandleCors::class,
//             \Laravel\Sanctum\Http\Middleware\EnsureFrontendRequestsAreStateful::class,
//             'throttle:api',
//             \Illuminate\Routing\Middleware\SubstituteBindings::class,
//         ],
//     ];

//     protected $middlewareAliases = [
//         'auth' => \Illuminate\Auth\Middleware\Authenticate::class,
//         'auth.basic' => \Illuminate\Auth\Middleware\AuthenticateWithBasicAuth::class,
//         'bindings' => \Illuminate\Routing\Middleware\SubstituteBindings::class,
//         'throttle' => \Illuminate\Routing\Middleware\ThrottleRequests::class,
//         'verified' => \Illuminate\Auth\Middleware\EnsureEmailIsVerified::class,
//     ];
// }


namespace App\Http;

use Illuminate\Foundation\Http\Kernel as HttpKernel;

class Kernel extends HttpKernel
{
    /**
     * The application's global HTTP middleware stack.
     */
    protected $middleware = [
        \Illuminate\Foundation\Http\Middleware\CheckForMaintenanceMode::class,
        \Illuminate\Http\Middleware\TrustProxies::class,
        \Illuminate\Http\Middleware\HandleCors::class,
        \Illuminate\Foundation\Http\Middleware\ValidatePostSize::class,
        \Illuminate\Foundation\Http\Middleware\ConvertEmptyStringsToNull::class,
    ];

    /**
     * The application's route middleware groups.
     */
    // protected $middlewareGroups = [
    //     'web' => [
    //           \App\Http\Middleware\EncryptCookies::class,
    //         // \Illuminate\Cookie\Middleware\EncryptCookies::class,
    //         \Illuminate\Cookie\Middleware\AddQueuedCookiesToResponse::class,
    //         \Illuminate\Session\Middleware\StartSession::class,
    //         \Illuminate\View\Middleware\ShareErrorsFromSession::class,
    //         \App\Http\Middleware\VerifyCsrfToken::class,
    //         // \Illuminate\Foundation\Http\Middleware\ValidateCsrfToken::class,
    //         \Illuminate\Routing\Middleware\SubstituteBindings::class,
    //     ],

    //     'api' => [
    //         \Illuminate\Http\Middleware\HandleCors::class,
    //         \Laravel\Sanctum\Http\Middleware\EnsureFrontendRequestsAreStateful::class,
    //         'throttle:api',
    //         \Illuminate\Routing\Middleware\SubstituteBindings::class,
    //     ],
    // ];

   protected $middlewareGroups = [
    'web' => [
        \App\Http\Middleware\EncryptCookies::class,
        \Illuminate\Cookie\Middleware\AddQueuedCookiesToResponse::class,
        \Illuminate\Session\Middleware\StartSession::class,
        \Illuminate\View\Middleware\ShareErrorsFromSession::class,
        \App\Http\Middleware\VerifyCsrfToken::class,
        \Illuminate\Routing\Middleware\SubstituteBindings::class,
    ],

    'api' => [
        \Laravel\Sanctum\Http\Middleware\EnsureFrontendRequestsAreStateful::class,
        'throttle:api',
        \Illuminate\Routing\Middleware\SubstituteBindings::class,
    ],
];





    /**
     * The application's middleware aliases.
     */
    protected $middlewareAliases = [
        'auth' => \Illuminate\Auth\Middleware\Authenticate::class,
        'auth.basic' => \Illuminate\Auth\Middleware\AuthenticateWithBasicAuth::class,
        'bindings' => \Illuminate\Routing\Middleware\SubstituteBindings::class,
        'throttle' => \Illuminate\Routing\Middleware\ThrottleRequests::class,
        'verified' => \Illuminate\Auth\Middleware\EnsureEmailIsVerified::class,
    ];
}



// namespace App\Http;

// use Illuminate\Foundation\Http\Kernel as HttpKernel;

// class Kernel extends HttpKernel
// {
//     protected $middleware = [
//         \App\Http\Middleware\Cors::class,
//     ];

//     protected $middlewareGroups = [
//         'web' => [
//         ],
//         'api' => [
//             \App\Http\Middleware\Cors::class,
//         ],
//     ];

//     protected $routeMiddleware = [
//         'cors' => \App\Http\Middleware\Cors::class,
//     ];
// }
