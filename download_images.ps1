$baseUrl = "https://imimapping.com/"
$images = @(
    "image/IMI%20LOGO.png",
    "contents/images/10/loveme.jpg",
    "contents/images/corporate-guys.jpg",
    "contents/images/10/career-1.jpg",
    "contents/images/10/educationm.jpg",
    "contents/images/10/imi-post-4.png",
    "contents/images/10/imi-post-3.jpg",
    "contents/images/10/imi-post-2.png",
    "image/social.jpg"
)

$destDir = "src/assets/images"
if (!(Test-Path -Path $destDir)) {
    New-Item -ItemType Directory -Path $destDir | Out-Null
}

foreach ($img in $images) {
    try {
        $filename = Split-Path $img -Leaf
        # Handle URL decoding for filename if needed, but for now just replace %20
        $filename = $filename.Replace("%20", " ")
        $url = $baseUrl + $img
        $outputPath = Join-Path $destDir $filename
        
        Write-Host "Downloading $url to $outputPath"
        Invoke-WebRequest -Uri $url -OutFile $outputPath -UserAgent "Mozilla/5.0"
    }
    catch {
        Write-Error "Failed to download $url : $_"
    }
}
