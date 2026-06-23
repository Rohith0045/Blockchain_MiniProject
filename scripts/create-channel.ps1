param(
    [string]$ChannelName = 'mychannel'
)

Write-Host 'Create channel guidance:'
Write-Host "peer channel create -o orderer.example.com:7050 -c $ChannelName -f ./channel-artifacts/$ChannelName.tx --outputBlock ./channel-artifacts/$ChannelName.block"
Write-Host ''
Write-Host 'This script is a guide only. Run it inside a Fabric CLI container after generating the channel transaction.'
