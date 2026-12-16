$ErrorActionPreference = 'Continue'
$base = 'https://images.unsplash.com'

$categoryImages = @{
  'cat-fashion'     = 'photo-1445205170230-053b83016050'
  'cat-beauty'      = 'photo-1596462502278-27bfdc403348'
  'cat-bags'        = 'photo-1553062407-98eeb64c6a62'
  'cat-shoes'       = 'photo-1542291026-7eec264c27ff'
  'cat-electronics' = 'photo-1498049794561-7780e7231661'
  'cat-home'        = 'photo-1618221195710-dd6b41faaea6'
  'cat-perfumes'    = 'photo-1547887538-e3a2c3abf8be'
}

$productIds = @(
  'photo-1521572163474-6864f9cf17d4','photo-1539109136881-3be0616acf4b','photo-1551028719-00167b16eac5','photo-1583743814966-8936f37f5a3b','photo-1595777457583-95e059d581b8','photo-1539533018447-63fcce2678e3',
  'photo-1522335789203-aabd1fc54bc9','photo-1571781926291-c477ebfd024b','photo-1556228578-8c89e6adf883','photo-1620916566398-39f1143ab7be','photo-1612817288484-6f916006741a',
  'photo-1584917865442-de89df76afd3','photo-1594223270402-1a5c6d31d2c9','photo-1548036328-c9fa89d128fa','photo-1566150937-8b6fb9eb4c7a','photo-1590874103328-eac38a683ce7',
  'photo-1549298916-b41d501d3772','photo-1560769629-975ec94e6a86','photo-1600185365483-26d7a4cc7519','photo-1608231387042-66d1773070a5','photo-1495555961986-6d4c1ecb7be3',
  'photo-1505740420928-5e560c06d30e','photo-1523275335684-37898b6baf30','photo-1517336714731-489689fd1ca8','photo-1593642632823-8f785ba67e45','photo-1572569511254-d8f925fe2c1b','photo-1583394838336-acd977736f90',
  'photo-1586023492125-27b2c045efd7','photo-1493663284031-b7e3aefcae8','photo-1524758631624-e2822e304c36','photo-1555041469-a586c61ea9bc','photo-1484101403633-562f891dc69a',
  'photo-1594035910387-fea47794261f','photo-1615634260167-c8cd1936d5f6','photo-1595425959637-1bd65a96c9cf','photo-1592945403244-b3fbafd7f539','photo-1588401143910-e94c6cfb7f7f'
)

$failed = @()
foreach ($entry in $categoryImages.GetEnumerator()) {
  $out = "public\images\categories\$($entry.Key).webp"
  if (Test-Path $out) { continue }
  try {
    Invoke-WebRequest -Uri "$base/$($entry.Value)?auto=format&fit=crop&w=1200&q=80&fm=webp" -OutFile $out -TimeoutSec 30
    Write-Output "OK category $($entry.Key)"
  } catch { $failed += $entry.Key; Write-Output "FAIL category $($entry.Key)" }
}

foreach ($id in $productIds) {
  $out = "public\images\products\$id.webp"
  if (Test-Path $out) { continue }
  try {
    Invoke-WebRequest -Uri "$base/$id`?auto=format&fit=crop&w=900&q=80&fm=webp" -OutFile $out -TimeoutSec 30
    Write-Output "OK product $id"
  } catch { $failed += $id; Write-Output "FAIL product $id" }
}

# Hero image (above the fold, larger)
$out = 'public\images\hero.webp'
if (-not (Test-Path $out)) {
  try {
    Invoke-WebRequest -Uri "$base/photo-1445205170230-053b83016050?auto=format&fit=crop&w=1600&q=82&fm=webp" -OutFile $out -TimeoutSec 30
    Write-Output 'OK hero'
  } catch { $failed += 'hero'; Write-Output 'FAIL hero' }
}

Write-Output "FAILED COUNT: $($failed.Count)"
$failed | ForEach-Object { Write-Output $_ }
