import os,json
from pathlib import Path
from urllib.parse import urlsplit
owner,repo=os.environ['GITHUB_REPOSITORY'].split('/')
base=f'https://{owner.lower()}.github.io/' + ('' if repo.lower()==f'{owner.lower()}.github.io' else repo+'/')
url=os.environ.get('PASSPORT_URL','').strip() or base+'pasaporte.html'
u=urlsplit(url)
if u.scheme!='https' or not u.hostname or u.query or u.fragment or not u.path.endswith('/pasaporte.html'):
    raise ValueError('PASSPORT_URL debe ser una URL HTTPS a pasaporte.html sin parámetros')
Path('app/src/main/assets/www/passport-config.js').write_text('window.MANTARO_PASSPORT_URL = '+json.dumps(url)+';\n')
print('Pasaporte:',url)
