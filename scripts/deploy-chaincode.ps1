param(
    [string]$ChaincodeName = 'supplychain',
    [string]$ChaincodeVersion = '1.0'
)

Write-Host 'Deploy chaincode guidance:'
Write-Host "peer lifecycle chaincode package $ChaincodeName.tgz --path ../chaincode --lang node --label $ChaincodeName`_$ChaincodeVersion"
Write-Host "peer lifecycle chaincode install $ChaincodeName.tgz"
Write-Host "peer lifecycle chaincode approveformyorg ..."
Write-Host "peer lifecycle chaincode commit ..."
Write-Host ''
Write-Host 'Fill in the approval and commit flags for your orgs and channel.'
