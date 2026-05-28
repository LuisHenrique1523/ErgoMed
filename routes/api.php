use App\Http\Controllers\ScannerController;

Route::post('/scanner', [ScannerController::class, 'scan']);