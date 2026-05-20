$content = Get-Content 'script.js' -Raw
$content = $content -replace '\.reveal:not\(\.format \.reveal\)', '.reveal'
Set-Content 'script.js' $content
