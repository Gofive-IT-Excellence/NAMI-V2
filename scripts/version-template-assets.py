"""Publish content-named template assets so cached earlier releases cannot be reused."""
from pathlib import Path
import hashlib,re
root=Path(__file__).resolve().parents[1]
page=root/'index.html'
html=page.read_text()
for name in ['editable-templates.js','template-editor.js','template-editor.css','artwork-normalizer.js','ai-layout.js']:
    source=root/'assets'/name
    content=source.read_bytes()
    stem,ext=name.rsplit('.',1)
    version=f'{stem}.{hashlib.sha256(content).hexdigest()[:12]}.{ext}'
    for old in (root/'assets').glob(f'{stem}.*.{ext}'):
        if re.fullmatch(re.escape(stem)+r'\.[a-f0-9]{12}\.'+ext,old.name) and old.name!=version:old.unlink()
    (root/'assets'/version).write_bytes(content)
    html=re.sub(r'assets/'+re.escape(stem)+r'(?:\.[a-f0-9]{12})?\.'+ext+r'(?:\?[^"\s]*)?',f'assets/{version}',html)
page.write_text(html)
