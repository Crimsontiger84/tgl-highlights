#Requires -Version 5.1
<#
.SYNOPSIS
    Register Windows Task Scheduler job for daily 07:00 KST update (PRD §6.1).
#>

Set-StrictMode -Version Latest
$ErrorActionPreference = "Stop"

$TaskName = "TGL-WTGL-Daily-Update"
$RepoRoot = Split-Path -Parent $PSScriptRoot
$ScriptPath = Join-Path $RepoRoot "scripts\run_daily.ps1"

$Action = New-ScheduledTaskAction `
    -Execute "powershell.exe" `
    -Argument "-NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -File `"$ScriptPath`"" `
    -WorkingDirectory $RepoRoot

$Trigger = New-ScheduledTaskTrigger -Daily -At "07:00"

$Settings = New-ScheduledTaskSettingsSet `
    -StartWhenAvailable `
    -AllowStartIfOnBatteries `
    -DontStopIfGoingOnBatteries `
    -ExecutionTimeLimit (New-TimeSpan -Hours 1) `
    -MultipleInstances IgnoreNew

$CurrentUser = [System.Security.Principal.WindowsIdentity]::GetCurrent().Name
$RegisteredMode = "S4U (regardless of logon)"

try {
    # Attempt S4U logon (runs whether user is logged on or not, without storing password)
    $Principal = New-ScheduledTaskPrincipal -UserId $CurrentUser -LogonType S4U -RunLevel Limited
    Register-ScheduledTask `
        -TaskName $TaskName `
        -Action $Action `
        -Trigger $Trigger `
        -Settings $Settings `
        -Principal $Principal `
        -Description "Daily 07:00 KST TGL/WTGL Highlights Hub auto-updater" `
        -Force | Out-Null
} catch {
    # Fallback to Interactive if non-elevated account lacks SeBatchLogonRight / S4U registration permission
    Write-Warning "S4U registration failed ($($_.Exception.Message)). Falling back to Interactive logon mode."
    $RegisteredMode = "Interactive (fallback; run as Administrator for regardless-of-logon S4U)"
    $Principal = New-ScheduledTaskPrincipal -UserId $CurrentUser -LogonType Interactive -RunLevel Limited
    Register-ScheduledTask `
        -TaskName $TaskName `
        -Action $Action `
        -Trigger $Trigger `
        -Settings $Settings `
        -Principal $Principal `
        -Description "Daily 07:00 KST TGL/WTGL Highlights Hub auto-updater" `
        -Force | Out-Null
}

$Info = Get-ScheduledTaskInfo -TaskName $TaskName
Write-Output "Task registered: $TaskName"
Write-Output "Logon mode: $RegisteredMode"
Write-Output "NextRunTime: $($Info.NextRunTime)"
