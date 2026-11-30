#Requires -Version 5.1
<#
.SYNOPSIS
    Register Windows Task Scheduler job for daily 07:00 KST update (PRD §6.1, TASKS #2).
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
    -WakeToRun `
    -RunOnlyIfNetworkAvailable `
    -StartWhenAvailable `
    -AllowStartIfOnBatteries `
    -DontStopIfGoingOnBatteries `
    -ExecutionTimeLimit (New-TimeSpan -Hours 1) `
    -MultipleInstances IgnoreNew

$CurrentUser = [System.Security.Principal.WindowsIdentity]::GetCurrent().Name
$Principal = New-ScheduledTaskPrincipal -UserId $CurrentUser -LogonType Interactive -RunLevel Limited

Register-ScheduledTask `
    -TaskName $TaskName `
    -Action $Action `
    -Trigger $Trigger `
    -Settings $Settings `
    -Principal $Principal `
    -Description "Daily 07:00 KST TGL/WTGL Highlights Hub auto-updater" `
    -Force | Out-Null

$Task = Get-ScheduledTask -TaskName $TaskName
$Info = Get-ScheduledTaskInfo -TaskName $TaskName
Write-Output "Task registered: $TaskName"
Write-Output "LogonType: $($Task.Principal.LogonType)"
Write-Output "WakeToRun: $($Task.Settings.WakeToRun)"
Write-Output "RunOnlyIfNetworkAvailable: $($Task.Settings.RunOnlyIfNetworkAvailable)"
Write-Output "StartWhenAvailable: $($Task.Settings.StartWhenAvailable)"
Write-Output "DisallowStartIfOnBatteries: $($Task.Settings.DisallowStartIfOnBatteries)"
Write-Output "StopIfGoingOnBatteries: $($Task.Settings.StopIfGoingOnBatteries)"
Write-Output "NextRunTime: $($Info.NextRunTime)"
