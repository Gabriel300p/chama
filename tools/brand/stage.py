"""Stage the reviewed release; ordinary app builds never regenerate approved artwork."""
import hashlib
import json
import shutil
import sys
from pathlib import Path
from zipfile import ZipFile

WORKSPACE = Path(__file__).resolve().parents[2]
RELEASE = json.loads((WORKSPACE/'packages/assets/src/brand/release.json').read_text())
ARCHIVE = WORKSPACE / 'docs/brand/releases' / RELEASE['archive']

def stage(destination, landing=False):
    destination = Path(destination)
    digest = hashlib.sha256(ARCHIVE.read_bytes()).hexdigest()
    expected = ARCHIVE.with_suffix('.zip.sha256').read_text().split()[0]
    if digest != expected:
        raise ValueError('Brand kit checksum does not match the reviewed release')
    marker = destination / '.brand-kit-sha256'
    inputs = hashlib.sha256((digest + str(landing)).encode())
    if landing:
        for folder in ['photos', 'graphics']:
            for source in sorted((WORKSPACE/'packages/assets/src/brand'/folder).glob('*')):
                inputs.update(source.name.encode()); inputs.update(source.read_bytes())
    fingerprint = inputs.hexdigest()
    if marker.exists() and marker.read_text() == fingerprint and (destination/'kit/manifest.json').is_file():
        return
    if destination.exists():
        shutil.rmtree(destination)
    destination.mkdir(parents=True)
    with ZipFile(ARCHIVE) as archive:
        prefix = ARCHIVE.stem + '/'
        for name in archive.namelist():
            relative = Path(name).relative_to(prefix)
            target = destination / 'kit' / relative
            if name.endswith('/'):
                target.mkdir(parents=True, exist_ok=True)
            else:
                target.parent.mkdir(parents=True, exist_ok=True)
                target.write_bytes(archive.read(name))
    kit = destination / 'kit'
    shutil.copy2(ARCHIVE, kit / ARCHIVE.name)
    shutil.copy2(ARCHIVE.with_suffix('.zip.sha256'), kit / (ARCHIVE.name+'.sha256'))
    # Generated compatibility aliases; only the current release is tracked.
    shutil.copy2(ARCHIVE, kit / 'chama-brand-kit-v2-1-1.zip')
    shutil.copy2(ARCHIVE, kit / 'chama-brand-kit.zip')
    (kit/'chama-brand-kit-v2-1-1.zip.sha256').write_text(digest+'  chama-brand-kit-v2-1-1.zip\n')
    if landing:
        for name in ['photos', 'graphics']:
            shutil.copytree(WORKSPACE/'packages/assets/src/brand'/name,destination/'assets'/name)
    marker.write_text(fingerprint)

if __name__ == '__main__':
    stage(sys.argv[1], '--landing' in sys.argv[2:])
