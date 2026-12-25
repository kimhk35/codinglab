# Word fills in the page numbers of the contents page. Own hidden Word instance only; personal info is removed on save.
param([string]$File, [string]$Pdf)
$w = New-Object -ComObject Word.Application; $w.Visible = $false; $w.DisplayAlerts = 0
try { $d = $w.Documents.Open($File, $false, $false); $d.Content.ParagraphFormat.AddSpaceBetweenFarEastAndDigit = 0; $d.Content.ParagraphFormat.AddSpaceBetweenFarEastAndAlpha = 0; [void]$d.Fields.Update(); $d.Repaginate(); $d.RemovePersonalInformation = $true; $d.Save(); if ($Pdf) { $d.ExportAsFixedFormat($Pdf, 17) }; "word pages " + $d.ComputeStatistics(2); $d.Close($false) } finally { $w.Quit() }
