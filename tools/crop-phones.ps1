# Crops each phone mockup out of the 2x slide renders (2880x2160) for the case-study pages.
# Usage: powershell -File tools\crop-phones.ps1 -Source <slides-png dir> -Out <portfolio\assets\work>
param([string]$Source, [string]$Out)
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing
Add-Type -ReferencedAssemblies System.Drawing -TypeDefinition @"
using System; using System.Drawing; using System.Drawing.Imaging; using System.Collections.Generic; using System.Runtime.InteropServices;
public static class PhoneFinder {
  // A pixel is "frame-ish" when its darkest channel is bright: the purple/grey phone frame and
  // light screens pass; the near-black or deep-red slide backgrounds do not.
  public static List<Rectangle> Find(Bitmap bmp, int y0, int y1, int xMin, int minW) {
    int w = bmp.Width, h = bmp.Height;
    var data = bmp.LockBits(new Rectangle(0, 0, w, h), ImageLockMode.ReadOnly, PixelFormat.Format24bppRgb);
    byte[] px = new byte[data.Stride * h]; Marshal.Copy(data.Scan0, px, 0, px.Length);
    int stride = data.Stride; bmp.UnlockBits(data);
    Func<int,int,bool> on = (x, y) => { int i = y * stride + x * 3; return Math.Min(px[i], Math.Min(px[i+1], px[i+2])) > 55; };
    var col = new int[w];
    for (int x = xMin; x < w; x++) for (int y = y0; y < y1; y++) if (on(x, y)) col[x]++;
    var res = new List<Rectangle>(); int sx = -1;
    for (int x = xMin; x <= w; x++) {
      bool c = x < w && col[x] > 16;
      if (c && sx < 0) sx = x;
      if (!c && sx >= 0) {
        int ex = x;
        if (ex - sx >= minW) {
          int top = -1, bot = -1;
          for (int y = Math.Max(0, y0 - 120); y < Math.Min(h, y1 + 120); y++) {
            int n = 0; for (int xx = sx; xx < ex; xx += 2) if (on(xx, y)) n++;
            if (n > 8) { if (top < 0) top = y; bot = y; }
          }
          if (top >= 0) res.Add(new Rectangle(sx, top, ex - sx, bot - top + 1));
        }
        sx = -1;
      }
    }
    return res;
  }
}
"@

$jpeg = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq 'image/jpeg' }
function Save-Crop($bmp, $r, $width, $path) {
  $hgt = [int][math]::Round($r.Height * $width / $r.Width)
  $dst = New-Object System.Drawing.Bitmap $width, $hgt
  $g = [System.Drawing.Graphics]::FromImage($dst)
  $g.InterpolationMode = 'HighQualityBicubic'; $g.PixelOffsetMode = 'HighQuality'; $g.SmoothingMode = 'HighQuality'
  $g.DrawImage($bmp, (New-Object System.Drawing.Rectangle 0, 0, $width, $hgt), $r, 'Pixel')
  $p = New-Object System.Drawing.Imaging.EncoderParameters 1
  $p.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter ([System.Drawing.Imaging.Encoder]::Quality), 82L
  $dst.Save($path, $jpeg, $p); $g.Dispose(); $dst.Dispose()
}

function Pad($r) { New-Object System.Drawing.Rectangle ($r.X - 28), ($r.Y - 2), ($r.Width + 56), ($r.Height + 4) }
function Box($x, $y, $w, $h) { New-Object System.Drawing.Rectangle $x, $y, $w, $h }
# Every deck shares the same hero phone spot and four-up phone slots (2x px). Dark Mode screens are
# black, which the detector cannot see, so its phones use these fixed slots.
$heroBox = Box 2057 238 700 1458
$four = @((Box 156 596 580 1202), (Box 820 596 580 1202), (Box 1484 596 580 1202), (Box 2146 596 580 1202))
$fixed = @{ "dark-mode 14" = @((Box 770 596 578 1202), (Box 1534 596 578 1202)) }
foreach ($n in 6..12) { $fixed["dark-mode $n"] = $four }
$fixed["platinum-heart 8"] = $four; $fixed["buddy-messages 13"] = $four

# slug, file prefix, hero slide, flow slides
$sets = @(
  @('platinum-heart', 'Platinum heart', 1, (7..12)),
  @('dark-mode',      'Dark mode',      1, (6..12 + 14)),
  @('buddy-messages', 'Buddy Messages', 1, (7..17)),
  @('chess-learning', 'Chess learning', 1, (9..17))
)
$report = @()
foreach ($s in $sets) {
  $slug, $prefix, $hero, $flows = $s
  $dir = Join-Path $Out $slug
  New-Item -ItemType Directory -Force $dir | Out-Null
  Get-ChildItem $dir -Filter *.jpg | Remove-Item -Force
  $file = Get-ChildItem $Source | Where-Object { $_.Name -like ("$prefix {0:D2}.png" -f $hero) } | Select-Object -First 1
  $bmp = [System.Drawing.Bitmap]::FromFile($file.FullName)
  Save-Crop $bmp $heroBox 760 (Join-Path $dir 'hero.jpg')
  $bmp.Dispose()
  foreach ($n in $flows) {
    $file = Get-ChildItem $Source | Where-Object { $_.Name -like ("$prefix {0:D2}.png" -f $n) } | Select-Object -First 1
    $bmp = [System.Drawing.Bitmap]::FromFile($file.FullName)
    if ($fixed.ContainsKey("$slug $n")) { $rs = $fixed["$slug $n"] }
    else { $rs = [PhoneFinder]::Find($bmp, 700, 1700, 0, 400) | ForEach-Object { Pad $_ } }
    $i = 1
    foreach ($r in $rs) { Save-Crop $bmp $r 520 (Join-Path $dir ("{0:D2}-{1}.jpg" -f $n, $i)); $i++ }
    $report += "$slug $n : $($rs.Count) phones  " + (($rs | ForEach-Object { "$($_.X),$($_.Y) $($_.Width)x$($_.Height)" }) -join ' | ')
    $bmp.Dispose()
  }
}
$report
