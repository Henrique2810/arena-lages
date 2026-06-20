$mysqlBase = "C:\Users\Henrique\mysql\mysql-8.4.10-winx64"
$mysqlIni = "C:\Users\Henrique\mysql\my.ini"

$running = Get-CimInstance Win32_Process -Filter "name = 'mysqld.exe'" |
    Where-Object { $_.CommandLine -like "*$mysqlIni*" }

if ($running) {
    Write-Host "MySQL already running on this project configuration."
    exit 0
}

Start-Process -FilePath "$mysqlBase\bin\mysqld.exe" -ArgumentList "--defaults-file=$mysqlIni" -WindowStyle Hidden
Start-Sleep -Seconds 3

$portOpen = Test-NetConnection -ComputerName 127.0.0.1 -Port 3306 -InformationLevel Quiet
if ($portOpen) {
    Write-Host "MySQL started on 127.0.0.1:3306."
} else {
    Write-Error "MySQL did not open port 3306. Check C:\Users\Henrique\mysql\data for logs."
    exit 1
}
