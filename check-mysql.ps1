$mysql = "C:\Users\Henrique\mysql\mysql-8.4.10-winx64\bin\mysql.exe"

& $mysql -h 127.0.0.1 -P 3306 -u root -p1234 -e "SELECT VERSION(); SHOW DATABASES LIKE 'arena_lagess';"
