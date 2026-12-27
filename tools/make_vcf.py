# builds site/card/tamir-yitzhak.vcf with the logo icon as contact photo
from PIL import Image;import base64,io,sys
src=sys.argv[1] if len(sys.argv)>1 else '/mnt/project-files/logo/profile/profile-icon-1000.png'
im=Image.open(src).convert('RGB').resize((400,400),Image.LANCZOS)
b=io.BytesIO();im.save(b,'JPEG',quality=85,optimize=True);d=base64.b64encode(b.getvalue()).decode()
line='PHOTO;ENCODING=b;TYPE=JPEG:'+d
folded=line[:75]+''.join('\r\n '+line[i:i+74] for i in range(75,len(line),74))
L=['BEGIN:VCARD','VERSION:3.0','N:יצחק;תמיר;;;','FN:תמיר יצחק','ORG:תמיר יצחק סוכנות לביטוח, פנסיה ופיננסים','TITLE:סוכן ביטוח, פנסיה ופיננסים',
'TEL;TYPE=CELL:+972542273544','TEL;TYPE=WORK,VOICE:+972733348804','EMAIL;TYPE=WORK:office@tamirfinance.co.il','ADR;TYPE=WORK:;;גזית 7;פתח תקווה;;;ישראל',
'URL:https://tamirfinance.co.il/',folded,'END:VCARD','']
open('site/card/tamir-yitzhak.vcf','w',encoding='utf-8',newline='').write('\r\n'.join(L))
