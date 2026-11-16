"""Verify a private deployment; access token stays only in hidden stdin/memory."""
import hashlib
import json
import sys
import termios
import urllib.request
import urllib.error
import urllib.parse
from pathlib import Path

class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self,*args,**kwargs):return None

attrs=termios.tcgetattr(sys.stdin)
hidden=attrs.copy();hidden[3]&=~termios.ECHO;termios.tcsetattr(sys.stdin,termios.TCSANOW,hidden)
print('Ready for verification JSON on stdin (input is hidden).',flush=True)
try:data=json.loads(sys.stdin.readline())
finally:termios.tcsetattr(sys.stdin,termios.TCSANOW,attrs)
token=data['token'];token=token if token.startswith('Bearer ') else 'Bearer '+token
opener=urllib.request.build_opener(NoRedirect())
results=[]
redirects=[]
origin=urllib.parse.urlsplit(data['url'])
for route in ['', 'styles.css','components/device-mockup.js','kit/fonts/bricolage.woff2','kit/fonts/manrope.woff2','assets/photos/hero-bairro-v21.webp','assets/graphics/camiseta.svg','kit/chama-brand-kit-v2-1-1.zip','estudos/','refino-c/','historico/v1/','historico/v2/','historico/v2-1/','kit/style-guide.html','kit/tokens/ui-dark.json']:
    url=data['url'].rstrip('/')+'/'+route
    for attempt in range(4):
        request=urllib.request.Request(url,headers={'OAI-Sites-Authorization':token})
        try:
            response=opener.open(request,timeout=60)
            break
        except urllib.error.HTTPError as e:
            if e.code not in [301,302,303,307,308]:raise
            target=urllib.parse.urljoin(url,e.headers['Location'])
            parsed=urllib.parse.urlsplit(target)
            assert (parsed.scheme,parsed.netloc)==(origin.scheme,origin.netloc),'Refusing credential forwarding outside the selected Site'
            redirects.append({'from':urllib.parse.urlsplit(url).path,'to':parsed.path,'status':e.code})
            url=target
    else:raise RuntimeError('Too many redirects')
    with response:
        body=response.read();assert response.status==200
        if route=='':assert b'kit/chama-brand-kit-v2-1-1.zip' in body and b'device-mockup' in body
        if route=='' and data.get('hero_image'):assert ('class="hero-photo"><img src="assets/photos/'+data['hero_image']+'"').encode() in body
        if route.endswith('.zip'):assert hashlib.sha256(body).hexdigest()==data['zip_sha256']
        if route=='styles.css':
            assert b'../final/' not in body, 'Unexported repository font paths in production CSS'
            if data.get('css_sha256'):assert hashlib.sha256(body).hexdigest()==data['css_sha256']
        results.append({'path':'/'+route,'status':response.status,'bytes':len(body)})
report={'url':data['url'],'deployment_id':data['deployment_id'],'status':'passed','routes':results,'canonical_redirects':redirects,'zip_sha256':data['zip_sha256'],'css_sha256':data.get('css_sha256')}
(Path(__file__).resolve().parents[1]/'verification-live.json').write_text(json.dumps(report,indent=2)+'\n')
print(json.dumps(report),flush=True)
