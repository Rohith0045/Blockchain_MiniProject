param(
    [string]$NetworkDir = (Join-Path $PSScriptRoot '..\network')
)

$compose = Join-Path $NetworkDir 'docker-compose.template.yml'
Write-Host 'Start the Fabric network from the network folder using docker compose:'
Write-Host "docker compose -f `"$compose`" up -d"
Write-Host ''
Write-Host 'This script is a guide only. Replace the template with your generated compose file first.'
