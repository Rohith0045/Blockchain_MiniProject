param(
    [string]$FabricVersion = '2.5',
    [string]$ProjectRoot = (Resolve-Path (Join-Path $PSScriptRoot '..')).Path
)

Write-Host 'Fabric supply chain bootstrap starter'
Write-Host "Project root: $ProjectRoot"
Write-Host "Target Fabric version: $FabricVersion"
Write-Host ''
Write-Host 'Required manual steps:'
Write-Host '1. Install Docker Desktop.'
Write-Host '2. Download Fabric binaries and samples.'
Write-Host '3. Generate crypto material with Fabric CA or cryptogen.'
Write-Host '4. Start the network with docker compose.'
Write-Host '5. Deploy the chaincode and create a wallet identity.'
