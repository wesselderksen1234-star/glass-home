import re
p='web/app.html';s=open(p).read();tz=open('web/tz.js').read()
i=s.find('<script type="text/plain" id="tzsrc">');j=s.find('</script>',i)
s=s[:i]+'<script type="text/plain" id="tzsrc">\n'+tz+s[j:]
open(p,'w').write(s)
