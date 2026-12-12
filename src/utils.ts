import type {Ayar,Data,Faaliyet,Tur} from './types';
export const DEFAULT_COLORS:Record<Tur,string>={ders:'#2E7D32',hizmet:'#1565C0',mesveret:'#6A1B9A',ziyaret:'#EF6C00',faaliyet:'#455A64'};
export const DEFAULT_TEMPLATE='Selamün aleyküm {isim}, {tarih} günü saat {saat}\'te {yer} adresinde dersimiz var. {ders} {ikram} İnşaallah görüşürüz. — {vakif}';
export const defaultSettings: Ayar={tema:'sistem',anaRenk:'#0F5132',turRenkleri:DEFAULT_COLORS,brifingAktif:false,brifingSaat:'07:30',haftalikOzetAktif:false,whatsappSablonu:DEFAULT_TEMPLATE,sonHatirlatmalar:[]};
export const blankData:Data={kisiler:[],faaliyetler:[],katilimcilar:[],ikramlar:[],dersler:[],gruplar:[],maddeler:[],mesveretKayitlari:[],kararlar:[],ayar:defaultSettings};
export const id=()=>crypto.randomUUID();
export const dateKey=(d:Date)=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
export const today=()=>dateKey(new Date());
export function expandEvents(events:Faaliyet[],from:string,to:string):Faaliyet[]{
  const occurrences=events.flatMap(event=>{
    const rule=event.tekrar;
    if(!rule?.gunler.length)return event.tarih>=from&&event.tarih<=to?[event]:[];
    const first=event.tarih>from?event.tarih:from;
    const last=rule.bitisTarihi&&rule.bitisTarihi<to?rule.bitisTarihi:to;
    if(first>last)return [];
    const result:Faaliyet[]=[];
    const cursor=new Date(`${first}T12:00:00`),end=new Date(`${last}T12:00:00`);
    for(;cursor<=end;cursor.setDate(cursor.getDate()+1)){
      const occurrenceDate=dateKey(cursor),weekday=(cursor.getDay()+6)%7;
      if(occurrenceDate>=event.tarih&&rule.gunler.includes(weekday))result.push({...event,tarih:occurrenceDate});
    }
    return result;
  });
  return occurrences.sort((a,b)=>a.tarih.localeCompare(b.tarih)||a.baslangic.localeCompare(b.baslangic));
}
export const formatDate=(s:string,opts:Intl.DateTimeFormatOptions={weekday:'long',day:'numeric',month:'long',year:'numeric'})=>new Intl.DateTimeFormat('tr-TR',opts).format(new Date(`${s}T12:00:00`));
export const turNames:Record<Tur,string>={ders:'Ders',hizmet:'Hizmet',mesveret:'Meşveret',ziyaret:'Ziyaret',faaliyet:'Faaliyet'};
export const isLight=(hex:string)=>{const h=hex.replace('#','');const n=parseInt(h.length===3?h.split('').map(x=>x+x).join(''):h,16);return(.299*((n>>16)&255)+.587*((n>>8)&255)+.114*(n&255))>160};
export function makeIcs(events:Faaliyet[]){const esc=(s='')=>s.replace(/\\/g,'\\\\').replace(/;/g,'\\;').replace(/,/g,'\\,').replace(/\n/g,'\\n');const fold=(line:string)=>{let out='',count=0;for(const ch of line){const n=new TextEncoder().encode(ch).length;if(count+n>73){out+='\r\n ';count=1;}out+=ch;count+=n;}return out;};const stamp=new Date().toISOString().replace(/[-:]/g,'').replace(/\.\d{3}/,'');const lines=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Hizmet Takvimi//TR','CALSCALE:GREGORIAN','METHOD:PUBLISH'];for(const e of events){const [y,m,d]=e.tarih.split('-');const [hh,mm]=e.baslangic.split(':');let end=e.bitis||`${String((+hh+1)%24).padStart(2,'0')}:${mm}`;const [eh,em]=end.split(':');const dt=(h:string,min:string)=>`${y}${m}${d}T${h}${min}00`;lines.push('BEGIN:VEVENT',`UID:${e.tekrar?`${e.id}-${e.tarih}`:e.id}@hizmet-takvimi.local`,`DTSTAMP:${stamp}`,`DTSTART;TZID=Europe/Istanbul:${dt(hh,mm)}`,`DTEND;TZID=Europe/Istanbul:${dt(eh,em)}`,`SUMMARY:${esc(e.baslik)}`,`DESCRIPTION:${esc(e.not||'')}`,`LOCATION:${esc(e.yer||'')}`,'BEGIN:VALARM','TRIGGER:-P1D','ACTION:DISPLAY',`DESCRIPTION:${esc(e.baslik)} - 1 gün kaldı`,'END:VALARM','BEGIN:VALARM','TRIGGER:-PT1H','ACTION:DISPLAY',`DESCRIPTION:${esc(e.baslik)} - 1 saat kaldı`,'END:VALARM','END:VEVENT');}lines.push('END:VCALENDAR');return lines.map(fold).join('\r\n')+'\r\n';}
export function downloadIcs(events:Faaliyet[],name='hizmet-takvimi.ics'){const blob=new Blob([makeIcs(events)],{type:'text/calendar;charset=utf-8'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;a.click();URL.revokeObjectURL(a.href);}
