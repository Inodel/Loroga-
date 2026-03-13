# PowerShell script to inject navigation.js into all HTML files

$rootPath = "C:\Users\pc\OneDrive\Desktop\LorogaPro\loroga"
$navScript = '<script src="/js/navigation.js" defer></script>'

# Get all index.html files
$htmlFiles = Get-ChildItem -Path $rootPath -Filter "index.html" -Recurse

foreach ($file in $htmlFiles) {
    Write-Host "Processing: $($file.FullName)"
    
    # Read the file content
    $content = Get-Content -Path $file.FullName -Raw
    
    # Try to inject before </head> tag first
    if ($content -match '</head>') {
        $newContent = $content -replace '</head>', "$navScript`n</head>"
        Set-Content -Path $file.FullName -Value $newContent -NoNewline
        Write-Host "  ✓ Injected before </head>"
    }
    # If no </head>, try before </body>
    elseif ($content -match '</body>') {
        $newContent = $content -replace '</body>', "$navScript`n</body>"
        Set-Content -Path $file.FullName -Value $newContent -NoNewline
        Write-Host "  ✓ Injected before </body>"
    }
    # If no closing tags found, try to inject at the end
    else {
        Add-Content -Path $file.FullName -Value "`n$navScript"
        Write-Host "  ✓ Appended at end of file"
    }
}

Write-Host "`n✅ Navigation script injected successfully!"
Write-Host "Files updated: $($htmlFiles.Count)"
