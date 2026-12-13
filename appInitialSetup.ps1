#!/usr/bin/env pwsh
<#
.SYNOPSIS
    One-time workstation setup for this ServiceNow SDK app repository.
.DESCRIPTION
    Steps: tool checks -> Node.js version check -> npm ci/install -> now-sdk auth
    -> now-sdk dependencies -> local smoke-test build (nothing is sent to the instance).
    Works in Windows PowerShell 5.1 and PowerShell 7+.
.PARAMETER InstanceUrl
    e.g. https://dev12345.service-now.com. Prompted for if omitted; blank skips credential setup.
.PARAMETER AuthAlias
    Credential alias used by now-sdk --auth. Default: pdi
.EXAMPLE
    .\appInitialSetup.ps1 -InstanceUrl https://dev12345.service-now.com
#>
[CmdletBinding()]
param(
    [string]$InstanceUrl,
    [string]$AuthAlias = 'pdi'
)

Set-StrictMode -Version Latest
$ErrorActionPreference = 'Stop'

$ProgName = Split-Path -Leaf $PSCommandPath
$MinNodeVersion = [version]'20.18.0'  # Raise to match the @servicenow/sdk version in package.json

function Abort([string]$Message) {
    $Host.UI.WriteErrorLine("${ProgName}: ERROR: $Message")
    exit 1
}
function Write-Step([string]$Message) { Write-Host "`n=== $Message ===" -ForegroundColor Cyan }

foreach ($bin in 'node', 'npm', 'git') {
    if (Get-Command $bin -ErrorAction SilentlyContinue) { continue }
    Abort "$ProgName requires '$bin' in your search path"
}

# *.cmd shims avoid execution-policy blocks on npm.ps1 and work for local bin links on Windows
$onWindows = $env:OS -eq 'Windows_NT'
$Npm = if ($onWindows) { 'npm.cmd' } else { 'npm' }
$Sdk = if ($onWindows) { 'node_modules\.bin\now-sdk.cmd' } else { 'node_modules/.bin/now-sdk' }

Set-Location $PSScriptRoot
if (-not ((Test-Path package.json) -and (Test-Path now.config.json))) {
    Abort 'Script must be in the app repo root (next to package.json and now.config.json)'
}

Write-Step 'Checking Node.js version'
$nodeVersion = [version](& node -p 'process.versions.node')
if ($nodeVersion -lt $MinNodeVersion) {
    Abort "Node.js v$nodeVersion is older than required v$MinNodeVersion"
}
Write-Host "Node.js v$nodeVersion, npm $(& $Npm -v)"

Write-Step 'Installing npm dependencies'
$installCommand = if (Test-Path package-lock.json) { 'ci' } else { 'install' }
& $Npm $installCommand
if ($LASTEXITCODE) { Abort "npm $installCommand failed" }
if (-not (Test-Path $Sdk)) {
    Abort "$Sdk not found; is @servicenow/sdk in package.json devDependencies?"
}
& $Sdk --version
if ($LASTEXITCODE) { Abort 'now-sdk failed to run' }

Write-Step 'Configuring instance credentials'
if (-not $InstanceUrl) { $InstanceUrl = Read-Host 'Instance URL (blank to skip)' }
$authReady = [bool]$InstanceUrl
if (-not $authReady) { Write-Warning 'No instance URL; skipping auth and dependencies' }

# 'auth --list' prints each alias alone on a line as "[alias]", or "*[alias]" for the default
# (format verified in @servicenow/sdk-cli 3.0.0 through 4.15.0). FORCE_COLOR=0 suppresses ANSI.
$aliasExists = $false
if ($authReady) {
    $env:FORCE_COLOR = '0'
    $listing = @(& $Sdk auth --list)
    Remove-Item Env:FORCE_COLOR
    $aliasExists = ($listing -ccontains "[$AuthAlias]") -or ($listing -ccontains "*[$AuthAlias]")
}
if ($aliasExists) { Write-Host "Alias '$AuthAlias' already exists; not re-adding" }

if ($authReady -and -not $aliasExists) {
    & $Sdk auth --add $InstanceUrl --type basic --alias $AuthAlias
    $authReady = $LASTEXITCODE -eq 0
    if (-not $authReady) { Write-Warning 'now-sdk auth --add failed' }
}
if ($authReady) {
    & $Sdk auth --use $AuthAlias
    $authReady = $LASTEXITCODE -eq 0
    if (-not $authReady) { Write-Warning 'now-sdk auth --use failed' }
}
if ($authReady) {
    Write-Step 'Downloading script type definitions'
    & $Sdk dependencies
    if ($LASTEXITCODE) { Write-Warning 'now-sdk dependencies failed (non-fatal)' }
}

Write-Step 'Smoke-test build (local only)'
& $Sdk build
if ($LASTEXITCODE) { Abort 'now-sdk build failed' }

if ($installCommand -ne 'ci') {
    Write-Warning ("package-lock.json was just created. Commit it once:`n" +
        "    git add package-lock.json; git commit -m 'Add package-lock.json'; git push")
}

Write-Step 'Setup complete'
