#Requires -Version 5.1
<#
.SYNOPSIS
    Daily 07:00 KST automation pipeline for TGL / WTGL Highlights Hub (PRD §6.2, TASKS #2).
#>

param(
    [switch]$TestGuard
)

Set-StrictMode -Version Latest
$ErrorActionPreference = "Stop"

$RepoRoot = Split-Path -Parent $PSScriptRoot
Set-Location $RepoRoot

$LogDir = Join-Path $RepoRoot "logs"
if (-not (Test-Path $LogDir)) {
    New-Item -ItemType Directory -Path $LogDir | Out-Null
}

$TodayKst = [System.TimeZoneInfo]::ConvertTimeBySystemTimeZoneId([DateTime]::UtcNow, "Korea Standard Time")
$DateStr = $TodayKst.ToString("yyyy-MM-dd")
$LogFile = Join-Path $LogDir "$DateStr.log"

function Write-Log {
    param([string]$Message)
    $ts = [System.TimeZoneInfo]::ConvertTimeBySystemTimeZoneId([DateTime]::UtcNow, "Korea Standard Time").ToString("yyyy-MM-dd HH:mm:ss")
    $line = "[$ts KST] $Message"
    Write-Host $line
    Add-Content -Path $LogFile -Value $line -Encoding UTF8
}

function Invoke-LoggedCommand {
    param(
        [string]$FilePath,
        [string[]]$Arguments
    )
    Write-Log "RUN: $FilePath $($Arguments -join ' ')"
    $output = & $FilePath @Arguments 2>&1
    $exitCode = $LASTEXITCODE
    foreach ($line in $output) {
        Add-Content -Path $LogFile -Value ($line.ToString()) -Encoding UTF8
    }
    return @{
        ExitCode = $exitCode
        Output   = ($output | Out-String)
    }
}

function Test-PathAllowed {
    param([string]$RelPath)
    $norm = $RelPath.Trim().Trim('"') -replace '\\', '/'
    if ($norm -match '^data/') { return $true }
    if ($norm -match '^assets/screenshots/') { return $true }
    if ($norm -eq 'REPORT.md') { return $true }
    return $false
}

function Assert-AllowedChanges {
    <#
    .SYNOPSIS
        Verify git status --porcelain only touches data/**, assets/screenshots/**, or REPORT.md.
        Reverts unauthorized changes, logs violation, and returns $false if any violation exists.
    #>
    $statusLines = @(& git status --porcelain -uall)
    $violations = @()

    foreach ($line in $statusLines) {
        if ([string]::IsNullOrWhiteSpace($line) -or $line.Length -lt 4) { continue }
        $xy = $line.Substring(0, 2)
        $rawPath = $line.Substring(3).Trim()

        # Handle renames: "old -> new"
        $pathsToCheck = @()
        if ($rawPath -match ' -> ') {
            $parts = $rawPath -split ' -> '
            $pathsToCheck += $parts[0]
            $pathsToCheck += $parts[1]
        } else {
            $pathsToCheck += $rawPath
        }

        foreach ($p in $pathsToCheck) {
            $cleanPath = $p.Trim().Trim('"') -replace '\\', '/'
            if (-not (Test-PathAllowed -RelPath $cleanPath)) {
                $violations += [PSCustomObject]@{
                    Status = $xy
                    Path   = $cleanPath
                }
            }
        }
    }

    if ($violations.Count -eq 0) {
        return $true
    }

    $vList = ($violations | ForEach-Object { "[$($_.Status)] $($_.Path)" }) -join ", "
    Write-Log "SECURITY GUARD VIOLATION: Unauthorized file changes outside allowed paths (data/**, assets/screenshots/**, REPORT.md): $vList"

    foreach ($v in $violations) {
        $fullPath = Join-Path $RepoRoot ($v.Path -replace '/', '\')
        if ($v.Status -eq '??') {
            if (Test-Path $fullPath) {
                Remove-Item -Path $fullPath -Force -Recurse -ErrorAction SilentlyContinue
                Write-Log "GUARD REVERT: Removed unauthorized untracked file $($v.Path)"
            }
        } else {
            $null = & git reset -q HEAD -- $v.Path 2>$null
            $null = & git checkout -- $v.Path 2>$null
            Write-Log "GUARD REVERT: Restored unauthorized tracked file $($v.Path)"
        }
    }

    # Also revert data/ changes so no tainted update is deployed
    $null = & git checkout -- data 2>$null
    Write-Log "GUARD ABORT: Deployment aborted due to unauthorized path modification."
    return $false
}

if ($TestGuard) {
    Write-Log "=== Running path guard verification (-TestGuard) ==="
    $ok = Assert-AllowedChanges
    if ($ok) {
        Write-Log "GUARD TEST RESULT: PASS (all changes within allowed paths)"
        exit 0
    } else {
        Write-Log "GUARD TEST RESULT: BLOCKED (unauthorized changes detected & reverted)"
        exit 2
    }
}

Write-Log "=== Starting daily TGL/WTGL pipeline ($DateStr) ==="

# 1. git pull --rebase origin main
$pullRes = Invoke-LoggedCommand -FilePath "git" -Arguments @("pull", "--rebase", "origin", "main")
if ($pullRes.ExitCode -ne 0) {
    Write-Log "WARN: git pull --rebase failed (exit $($pullRes.ExitCode)); continuing with local state."
}

# 2. Capture official screenshots
$shotRes = Invoke-LoggedCommand -FilePath "python" -Arguments @("scripts/screenshot.py")
if ($shotRes.ExitCode -ne 0) {
    Write-Log "WARN: screenshot.py returned exit $($shotRes.ExitCode)"
}

# 3. Run agy -p with scripts/agy_prompt.md
$PromptPath = Join-Path $RepoRoot "scripts\agy_prompt.md"
$PromptContent = Get-Content -Path $PromptPath -Raw -Encoding UTF8
$agyRes = Invoke-LoggedCommand -FilePath "agy" -Arguments @(
    "-p", $PromptContent,
    "--dangerously-skip-permissions",
    "--disable-slash-commands"
)
if ($agyRes.ExitCode -ne 0) {
    Write-Log "WARN: agy -p initial run exited with $($agyRes.ExitCode)"
}

# Guard check immediately after agy execution
if (-not (Assert-AllowedChanges)) {
    exit 1
}

# 4 & 5. Validate with up to 2 fix retries via agy -p
$ValidationPassed = $false
$MaxRetries = 2

for ($attempt = 0; $attempt -le $MaxRetries; $attempt++) {
    $valRes = Invoke-LoggedCommand -FilePath "python" -Arguments @("scripts/validate.py")
    if ($valRes.ExitCode -eq 0) {
        $ValidationPassed = $true
        Write-Log "Validation PASSED on attempt $($attempt + 1)."
        break
    }

    Write-Log "Validation FAILED on attempt $($attempt + 1)."
    if ($attempt -lt $MaxRetries) {
        $fixPrompt = @"
안전 제한: 오직 data/**, assets/screenshots/**, REPORT.md만 수정할 수 있으며 git 실행·패키지 설치·파일 삭제를 금지한다.
scripts/validate.py 검증이 실패했다. 아래 오류 목록을 확인하고 data/ 파일을 수정해 검증을 통과시켜라.
기존 아카이브 항목은 삭제하거나 id를 변경하지 말고, 신규 항목 또는 스키마/링크 오류만 수정하라.

검증 출력:
$($valRes.Output)
"@
        $null = Invoke-LoggedCommand -FilePath "agy" -Arguments @(
            "-p", $fixPrompt,
            "--dangerously-skip-permissions",
            "--disable-slash-commands"
        )
        if (-not (Assert-AllowedChanges)) {
            exit 1
        }
    }
}

# Remove temporary helper manifest if present before committing
$TempManifest = Join-Path $RepoRoot "data\.latest_screenshots.json"
if (Test-Path $TempManifest) {
    Remove-Item -Path $TempManifest -Force
}

# Final guard check before staging & pushing
if (-not (Assert-AllowedChanges)) {
    exit 1
}

if ($ValidationPassed) {
    # 6. Commit and push
    $null = Invoke-LoggedCommand -FilePath "git" -Arguments @("add", "data", "assets/screenshots")
    $diffCheck = & git diff --cached --quiet
    if ($LASTEXITCODE -ne 0) {
        $commitRes = Invoke-LoggedCommand -FilePath "git" -Arguments @("commit", "-m", "chore: daily TGL/WTGL update $DateStr")
        if ($commitRes.ExitCode -eq 0) {
            $pushRes = Invoke-LoggedCommand -FilePath "git" -Arguments @("push", "origin", "main")
            if ($pushRes.ExitCode -ne 0) {
                Write-Log "ERROR: git push failed (exit $($pushRes.ExitCode))."
                exit 1
            }
        }
    } else {
        Write-Log "No staged changes in data or assets/screenshots to commit."
    }
    Write-Log "=== Daily pipeline COMPLETED (PASS) ==="
    exit 0
} else {
    # 7. Final failure: revert data changes, record run_ok: false in status.json, commit & push
    Write-Log "ERROR: Validation failed after $MaxRetries retries. Reverting data/ and recording run_ok=false."
    $null = Invoke-LoggedCommand -FilePath "git" -Arguments @("checkout", "--", "data")

    $IsoNow = [System.TimeZoneInfo]::ConvertTimeBySystemTimeZoneId([DateTime]::UtcNow, "Korea Standard Time").ToString("yyyy-MM-ddTHH:mm:ss+09:00")
    $pySetFail = @"
import json
from pathlib import Path
p = Path("data/status.json")
doc = json.loads(p.read_text(encoding="utf-8"))
doc["run_ok"] = False
doc["updated_at"] = "$IsoNow"
p.write_text(json.dumps(doc, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
"@
    $null = Invoke-LoggedCommand -FilePath "python" -Arguments @("-c", $pySetFail)
    $null = Invoke-LoggedCommand -FilePath "git" -Arguments @("add", "data/status.json")
    $diffCheck = & git diff --cached --quiet
    if ($LASTEXITCODE -ne 0) {
        $null = Invoke-LoggedCommand -FilePath "git" -Arguments @("commit", "-m", "chore: record daily update failure $DateStr")
        $null = Invoke-LoggedCommand -FilePath "git" -Arguments @("push", "origin", "main")
    }
    Write-Log "=== Daily pipeline FAILED (reverted & recorded run_ok=false) ==="
    exit 1
}
