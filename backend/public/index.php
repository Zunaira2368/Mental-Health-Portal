 <?php
// use Illuminate\Http\Request;
// header("Access-Control-Allow-Origin: http://localhost:5173");
// header("Access-Control-Allow-Headers: Origin, Content-Type, Authorization, X-Requested-With, X-Auth-Token, Accept");
// header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
// header("Access-Control-Allow-Credentials: true");

// if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
//     header("HTTP/1.1 200 OK");
//     exit(0);
// }

// define('LARAVEL_START', microtime(true));

// require __DIR__ . '/../vendor/autoload.php';

// (require_once __DIR__ . '/../bootstrap/app.php')
//     ->handleRequest(Request::capture()); -->

// use Illuminate\Http\Request;

// header("Access-Control-Allow-Origin: http://localhost:5173");
// header("Access-Control-Allow-Headers: Origin, Content-Type, Authorization, X-Requested-With, X-Auth-Token, Accept");
// header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
// header("Access-Control-Allow-Credentials: true");

// if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
//     header("HTTP/1.1 200 OK");
//     exit(0);
// }

// define('LARAVEL_START', microtime(true));

// require __DIR__ . '/../vendor/autoload.php';

// // Fix: Yahan full class path use kiya hai taake "Class Not Found" ka error na aaye
// (require_once __DIR__ . '/../bootstrap/app.php')
//     ->handleRequest(Illuminate\Http\Request::capture());

use Illuminate\Contracts\Http\Kernel;
use Illuminate\Http\Request;

define('LARAVEL_START', microtime(true));

if (file_exists($maintenance = __DIR__.'/../storage/framework/maintenance.php')) {
    require $maintenance;
}

require __DIR__.'/../vendor/autoload.php';

$app = require_once __DIR__.'/../bootstrap/app.php';

$kernel = $app->make(Kernel::class);

$response = $kernel->handle(
    $request = Request::capture()
)->send();

$kernel->terminate($request, $response);