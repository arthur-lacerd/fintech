Set-Location $PSScriptRoot

docker compose up -d

Write-Host "Aguardando o banco ficar pronto..."
do {
    Start-Sleep -Seconds 5
    $pronto = docker compose logs oracle 2>$null | Select-String "DATABASE IS READY TO USE"
} until ($pronto)

Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd BackEnd\fintech; .\mvnw spring-boot:run"
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd FrontEnd\fintech; npm install; npm run dev"