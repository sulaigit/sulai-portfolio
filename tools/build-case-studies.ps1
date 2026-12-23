# Builds the four case-study pages from the slides exported from Figma ("Case study" page).
# Usage:  powershell -ExecutionPolicy Bypass -File tools\build-case-studies.ps1 [-Source <folder with the exported images>]
# It looks for files named like the Figma frames ("Platinum heart 01.png", "Dark mode 07@2x.jpg", ...),
# resizes them for the web into assets/work/<slug>/NN.jpg and writes work/<slug>.html.
param([string]$Source = "$env:USERPROFILE\Downloads", [int]$Width = 1920, [long]$Quality = 82)

$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing
$root = Split-Path $PSScriptRoot -Parent

$projects = @(
  @{ slug = 'platinum-heart'; prefix = 'Platinum heart'; a = 'PLATINUM '; b = 'HEART'; redFirst = $false; meta = 'AIRLEARN &bull; UI/UX CASE STUDY' },
  @{ slug = 'dark-mode';      prefix = 'Dark mode';      a = 'DARK ';     b = 'MODE';  redFirst = $false; meta = 'AIRLEARN &bull; UI/UX CASE STUDY' },
  @{ slug = 'buddy-messages'; prefix = 'Buddy Messages'; a = 'BUDDY';     b = ' MESSAGES'; redFirst = $true; meta = 'AIRLEARN &bull; UI/UX CASE STUDY' },
  @{ slug = 'chess-learning'; prefix = 'Chess Learning'; a = 'CHESS ';    b = 'LEARNING'; redFirst = $true; meta = 'AIRLEARN &bull; UI/UX CASE STUDY' }
)

$codec = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq 'image/jpeg' }
$ep = New-Object System.Drawing.Imaging.EncoderParameters 1
$ep.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter ([System.Drawing.Imaging.Encoder]::Quality), $Quality

$all = Get-ChildItem $Source -Recurse -File -Include *.png, *.jpg, *.jpeg, *.webp -ErrorAction SilentlyContinue
$counts = @{}
foreach ($p in $projects) {
  $rx = '^' + [regex]::Escape($p.prefix) + '\s*0*(\d+)(@\dx)?\.(png|jpe?g|webp)$'
  $files = $all | Where-Object { $_.Name -match $rx } |
    Sort-Object @{ e = { [int]([regex]::Match($_.Name, $rx, 'IgnoreCase').Groups[1].Value) } }, @{ e = { $_.LastWriteTime }; Descending = $true } |
    Group-Object { [int]([regex]::Match($_.Name, $rx, 'IgnoreCase').Groups[1].Value) } | ForEach-Object { $_.Group[0] }
  $out = Join-Path $root "assets\work\$($p.slug)"
  New-Item -ItemType Directory -Force $out | Out-Null
  Get-ChildItem $out -Filter *.jpg -ErrorAction SilentlyContinue | Remove-Item
  $i = 0
  foreach ($f in $files) {
    $i++
    $src = [System.Drawing.Image]::FromFile($f.FullName)
    $w = [Math]::Min($Width, $src.Width); $h = [int][Math]::Round($src.Height * $w / $src.Width)
    $bmp = New-Object System.Drawing.Bitmap $w, $h
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    $g.InterpolationMode = 'HighQualityBicubic'; $g.SmoothingMode = 'HighQuality'; $g.PixelOffsetMode = 'HighQuality'
    $g.Clear([System.Drawing.Color]::FromArgb(11, 11, 11)); $g.DrawImage($src, 0, 0, $w, $h)
    $bmp.Save((Join-Path $out ('{0:D2}.jpg' -f $i)), $codec, $ep)
    $g.Dispose(); $bmp.Dispose(); $src.Dispose()
  }
  $counts[$p.slug] = $i
  Write-Host ("{0,-16} {1,3} slides" -f $p.slug, $i)
}

# ---------- pages ----------
New-Item -ItemType Directory -Force (Join-Path $root 'work') | Out-Null
for ($k = 0; $k -lt $projects.Count; $k++) {
  $p = $projects[$k]; $n = $projects[($k + 1) % $projects.Count]
  $title = if ($p.redFirst) { "<span class=`"red`">$($p.a)</span>$($p.b)" } else { "$($p.a)<span class=`"red`">$($p.b)</span>" }
  $nextTitle = if ($n.redFirst) { "<span class=`"red`">$($n.a)</span>$($n.b)" } else { "$($n.a)<span class=`"red`">$($n.b)</span>" }
  $plain = ($p.a + $p.b).Trim()
  $slides = for ($s = 1; $s -le $counts[$p.slug]; $s++) {
    $num = '{0:D2}' -f $s
    $load = if ($s -le 2) { 'eager' } else { 'lazy' }
    "    <figure class=`"cs-slide`"><img src=`"../assets/work/$($p.slug)/$num.jpg`" alt=`"$plain case study, slide $s`" width=`"1440`" height=`"1080`" loading=`"$load`" decoding=`"async`"></figure>"
  }
  $html = @"
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>$plain &mdash; Case study &middot; Sulai</title>
<meta name="description" content="$plain &mdash; UI/UX case study by Sulai.">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Anton&family=Manrope:wght@400;500&display=swap" rel="stylesheet">
<link rel="stylesheet" href="case.css">
</head>
<body>
  <nav class="cs-nav">
    <a class="cs-nav__logo" href="../index.html" aria-label="Home"><img src="../assets/logo.svg" alt="Sulai logo"></a>
    <a class="cs-nav__back" href="../index.html#work"><span aria-hidden="true">&larr;</span> ALL WORK</a>
    <a class="cs-nav__cta" href="mailto:sulaimansulai01@gmail.com">LET&rsquo;S TALK &nearr;</a>
  </nav>

  <header class="cs-head">
    <p class="cs-head__meta">$($p.meta)</p>
    <h1 class="cs-head__title">$title</h1>
  </header>

  <main class="cs-slides">
$($slides -join "`n")
  </main>

  <a class="cs-next" href="$($n.slug).html">
    <p class="cs-next__label">NEXT PROJECT</p>
    <p class="cs-next__title"><span>$nextTitle</span><span class="cs-next__arrow" aria-hidden="true">&nearr;</span></p>
  </a>

  <footer class="cs-foot">
    <a href="https://www.linkedin.com/in/mdsulai/" target="_blank" rel="noopener">LINKEDIN &nearr;</a>
    <a href="https://dribbble.com/mdsulai" target="_blank" rel="noopener">DRIBBBLE &nearr;</a>
    <a href="https://www.behance.net/sulaimansu5f9d" target="_blank" rel="noopener">BEHANCE &nearr;</a>
    <a href="https://drive.google.com/file/d/1IwrvoKUhDebpsXB_zd5gsQEDugfsu11B/view?usp=sharing" target="_blank" rel="noopener">RESUME &nearr;</a>
  </footer>

<script>
  // Fade each slide in as it arrives; images fade in once loaded.
  (function () {
    var slides = document.querySelectorAll('.cs-slide');
    document.querySelectorAll('.cs-slide img').forEach(function (img) {
      function done() { img.classList.add('is-loaded'); }
      if (img.complete && img.naturalWidth) done(); else img.addEventListener('load', done);
    });
    if (!('IntersectionObserver' in window)) { slides.forEach(function (s) { s.classList.add('is-in'); }); return; }
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    slides.forEach(function (s) { io.observe(s); });
  })();
</script>
</body>
</html>
"@
  [IO.File]::WriteAllText((Join-Path $root "work\$($p.slug).html"), $html, (New-Object System.Text.UTF8Encoding $false))
}
Write-Host "Pages written to work\"
