$mysqlIni = "C:\Users\Henrique\mysql\my.ini"

$processes = Get-CimInstance Win32_Process -Filter "name = 'mysqld.exe'" |
    Where-Object { $_.CommandLine -like "*$mysqlIni*" }

if (-not $processes) {
    Write-Host "MySQL is not running for this project configuration."
    exit 0
}

$processes | ForEach-Object {
    Stop-Process -Id $_.ProcessId -Force
}

Write-Host "MySQL stopped."
