import {describe,it,expect,beforeEach,vi} from 'vitest';
import {fireEvent,render,screen,waitFor,within} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';
import {blankData,expandEvents,formatDate,makeIcs} from './utils';

async function loadDemo(user:ReturnType<typeof userEvent.setup>){
  await user.click(screen.getByRole('button',{name:'Ayarlar'}));
  await user.click(screen.getByRole('button',{name:'Örnek verileri yükle'}));
  await waitFor(()=>expect(JSON.parse(localStorage.getItem('hizmet-takvimi-v1')||'{}').kisiler).toHaveLength(6));
}

describe('Hizmet Takvimi kritik kullanıcı akışları',()=>{
  beforeEach(()=>localStorage.clear());

  it('kişi oluşturur, yeni faaliyete kişileri bağlar ve düzenlemeyi otomatik kaydeder',async()=>{
    const user=userEvent.setup();render(<App/>);
    await user.click(screen.getByRole('button',{name:'Kişiler'}));
    await user.click(screen.getByRole('button',{name:'Kişi ekle'}));
    await user.type(screen.getByPlaceholderText('Ad soyad'),'Ayşe Demir');
    await user.click(screen.getByRole('button',{name:'Kaydet'}));
    expect(await screen.findByText('Ayşe Demir')).toBeInTheDocument();

    await user.click(screen.getByRole('button',{name:'Yeni faaliyet ekle'}));
    await user.type(screen.getByLabelText('Başlık'),'Haftalık ders');
    await user.click(screen.getAllByRole('button',{name:/Ayşe Demir/}).find(button=>button.className.includes('select-person'))!);
    await user.click(screen.getByRole('button',{name:/Yeni kişi ekle/}));
    await user.type(screen.getByPlaceholderText('Ad soyad'),'Mehmet Kaya');
    await user.type(screen.getByPlaceholderText('Telefon'),'05321234567');
    await user.click(screen.getByRole('button',{name:'Ekle'}));
    await user.click(screen.getByRole('button',{name:'Kaydet'}));

    await waitFor(()=>{
      const stored=JSON.parse(localStorage.getItem('hizmet-takvimi-v1')||'{}');
      expect(stored.faaliyetler).toHaveLength(1);
      expect(stored.katilimcilar).toHaveLength(2);
      expect(stored.katilimcilar.every((a:{faaliyetId:string})=>a.faaliyetId===stored.faaliyetler[0].id)).toBe(true);
    });
    const title=screen.getByDisplayValue('Haftalık ders');
    await user.clear(title);await user.type(title,'Düzenlenen ders');
    await waitFor(()=>expect(JSON.parse(localStorage.getItem('hizmet-takvimi-v1')||'{}').faaliyetler[0].baslik).toBe('Düzenlenen ders'));
    await user.click(screen.getByRole('button',{name:'Katılımcılar'}));
    expect(screen.getByText(/2 davetli/)).toBeInTheDocument();
  });

  it('meşveret zamanı kaydeder, açık maddeleri devreder ve konuşulunca tikler',async()=>{
    const user=userEvent.setup();render(<App/>);await loadDemo(user);
    await user.click(screen.getByRole('button',{name:'Meşveret'}));
    await user.click(screen.getByRole('button',{name:/Amerika Meşvereti/}));
    await user.click(screen.getByRole('button',{name:'Meşveret zamanı belirle'}));
    fireEvent.change(screen.getByLabelText(/Saat · isteğe bağlı/),{target:{value:'19:45'}});
    await user.click(screen.getByRole('button',{name:'Zamanı kaydet'}));
    await waitFor(()=>expect(screen.getByText('2 madde önceki toplantıdan devredildi')).toBeInTheDocument());
    await user.click(screen.getByRole('button',{name:'Toplantılar'}));
    await user.click(screen.getByRole('button',{name:/19:45 · 0\/2 madde konuşuldu/}));
    const boxes=screen.getAllByRole('checkbox');expect(boxes).toHaveLength(2);
    await user.click(boxes[0]);
    await waitFor(()=>{
      const stored=JSON.parse(localStorage.getItem('hizmet-takvimi-v1')||'{}');
      expect(stored.mesveretKayitlari).toHaveLength(1);
      expect(stored.mesveretKayitlari[0].saat).toBe('19:45');
      expect(stored.mesveretKayitlari[0].konusulanMaddeIdleri).toHaveLength(1);
      expect(stored.faaliyetler).toHaveLength(4);
    });
  });

  it('WhatsApp davetinde telefonları uluslararası biçime çevirir ve gönderim onayı ister',async()=>{
    const user=userEvent.setup();render(<App/>);await loadDemo(user);
    await user.click(screen.getByRole('button',{name:'Bugün'}));
    await user.click(screen.getByRole('button',{name:/20:00/}));
    await user.click(screen.getByRole('button',{name:/WhatsApp'ta paylaş/}));
    expect(screen.getByText(/Önizleme/)).toBeInTheDocument();
    await user.click(screen.getByRole('button',{name:'Sıradaki kişiyi aç'}));
    expect(window.open).toHaveBeenCalledWith(expect.stringMatching(/wa\.me\/90532\d+\?text=/),'_blank','noopener,noreferrer');
    await user.click(screen.getByRole('button',{name:/Gönderildi/}));
    expect(screen.getByText(/1 \/ 4 kişi gönderildi/)).toBeInTheDocument();
  });

  it('son kullanılan özel hatırlatma çift seçenek oluşturmaz ve isteğe bağlı hatırlatmayı tetiklemez',async()=>{
    const data={...blankData,ayar:{...blankData.ayar,sonHatirlatmalar:['custom','1saat']}};
    localStorage.setItem('hizmet-takvimi-v1',JSON.stringify(data));
    const user=userEvent.setup();const initial=render(<App/>);await user.click(screen.getByRole('button',{name:'Yeni faaliyet ekle'}));
    expect(screen.getAllByRole('button',{name:'Başka zaman'})).toHaveLength(1);
    await user.click(screen.getByRole('button',{name:'Vazgeç'}));initial.unmount();

    const start=new Date(Date.now()+10*60_000);
    const date=`${start.getFullYear()}-${String(start.getMonth()+1).padStart(2,'0')}-${String(start.getDate()).padStart(2,'0')}`;
    localStorage.setItem('hizmet-takvimi-v1',JSON.stringify({...blankData,faaliyetler:[{id:'no-reminder',tur:'ders',baslik:'Deneme',tarih:date,baslangic:`${String(start.getHours()).padStart(2,'0')}:${String(start.getMinutes()).padStart(2,'0')}`,durum:'planlandi',hatirlatmaYok:true}]}));
    render(<App/>);
    expect(screen.queryByText(/Hatırlatma:.*Deneme/)).not.toBeInTheDocument();
  });

  it('rehber adımlarını ve takvim sekmesini açar',async()=>{
    const user=userEvent.setup();render(<App/>);await user.click(screen.getByRole('button',{name:'Ayarlar'}));
    await user.click(screen.getByRole('button',{name:/Rehberi aç/}));
    expect(screen.getByText('Bugün ekranından başlayın')).toBeInTheDocument();
    await user.click(screen.getByRole('button',{name:/Sonraki/}));
    expect(screen.getByText('Faaliyet ekleyin')).toBeInTheDocument();
    await user.click(screen.getByRole('button',{name:'Takvim'}));
    expect(screen.getByRole('heading',{name:'Takvim'})).toBeInTheDocument();
  });

  it('yoklama, faaliyet durumunu düzenleme ve silme sonrası geri alma çalışır',async()=>{
    const user=userEvent.setup();render(<App/>);await loadDemo(user);await user.click(screen.getByRole('button',{name:'Bugün'}));
    await user.click(screen.getByRole('button',{name:/Yoklama/}));
    const firstAttendee=screen.getAllByRole('button').find(b=>b.className==='attendance-person');expect(firstAttendee).toBeTruthy();
    await user.click(firstAttendee!);
    await waitFor(()=>expect(JSON.parse(localStorage.getItem('hizmet-takvimi-v1')||'{}').katilimcilar.some((a:{durum:string})=>a.durum==='geldi')).toBe(true));
    await user.click(screen.getByRole('button',{name:/20:00/}));
    fireEvent.change(screen.getByLabelText('Durum'),{target:{value:'oldu'}});
    await waitFor(()=>expect(JSON.parse(localStorage.getItem('hizmet-takvimi-v1')||'{}').faaliyetler.find((e:{baslik:string})=>e.baslik==='Ders').durum).toBe('oldu'));
    await user.click(screen.getByRole('button',{name:/Sil/}));
    const deleteButtons=screen.getAllByRole('button',{name:'Sil'});await user.click(deleteButtons.at(-1)!);
    await waitFor(()=>expect(JSON.parse(localStorage.getItem('hizmet-takvimi-v1')||'{}').faaliyetler.some((e:{baslik:string})=>e.baslik==='Ders')).toBe(false));
    await user.click(screen.getByRole('button',{name:/Geri al/}));
    await waitFor(()=>expect(JSON.parse(localStorage.getItem('hizmet-takvimi-v1')||'{}').faaliyetler.some((e:{baslik:string})=>e.baslik==='Ders')).toBe(true));
  });

  it('ayar temasını değiştirir ve JSON yedeğini yükler',async()=>{
    const user=userEvent.setup();render(<App/>);await user.click(screen.getByRole('button',{name:'Ayarlar'}));
    await user.click(screen.getByRole('button',{name:'Koyu'}));expect(document.documentElement.dataset.theme).toBe('koyu');
    const backup={...blankData,kisiler:[{id:'backup-person',adSoyad:'Yedek Kişi',etiket:'talebe',olusturmaTarihi:new Date().toISOString()}]};
    const file=new File([JSON.stringify(backup)],'yedek.json',{type:'application/json'});
    fireEvent.change(screen.getByLabelText('Yedekten yükle'),{target:{files:[file]}});
    await waitFor(()=>expect(JSON.parse(localStorage.getItem('hizmet-takvimi-v1')||'{}').kisiler[0].adSoyad).toBe('Yedek Kişi'));
  });

  it('seçilmiş hatırlatmayı zamanı geldiğinde gösterir ve gönderim kaydını saklar',async()=>{
    const start=new Date(Date.now()+30*60_000);const date=`${start.getFullYear()}-${String(start.getMonth()+1).padStart(2,'0')}-${String(start.getDate()).padStart(2,'0')}`;const time=`${String(start.getHours()).padStart(2,'0')}:${String(start.getMinutes()).padStart(2,'0')}`;
    localStorage.setItem('hizmet-takvimi-v1',JSON.stringify({...blankData,faaliyetler:[{id:'reminder-event',tur:'ders',baslik:'Hatırlatmalı ders',tarih:date,baslangic:time,durum:'planlandi',hatirlatmaYok:false,hatirlatma:{tur:'saatOnce',dakikaOnce:60}}]}));
    render(<App/>);expect(await screen.findByText(/Hatırlatma:.*Hatırlatmalı ders/)).toBeInTheDocument();
    await waitFor(()=>expect(JSON.parse(localStorage.getItem('hizmet-takvimi-v1')||'{}').ayar.sonHatirlatmalar.some((x:string)=>x.startsWith('sent:reminder-event:'))).toBe(true));
  });

  it('iCalendar dosyasına yerel saat, alarm ve Türkçe metni ekler',()=>{
    const ics=makeIcs([{id:'ics-1',tur:'ders',baslik:'İman dersi, özel',tarih:'2026-12-12',baslangic:'20:00',bitis:'21:00',yer:'Çankaya',durum:'planlandi',hatirlatmaYok:true}]);
    expect(ics).toContain('DTSTART;TZID=Europe/Istanbul:20261212T200000');
    expect(ics).toContain('TRIGGER:-P1D');expect(ics).toContain('TRIGGER:-PT1H');expect(ics).toContain('İman dersi\\, özel');
    expect(ics.split('\r\n').every(line=>new TextEncoder().encode(line).length<=75)).toBe(true);
  });

  it('haftalık tekrar günlerini ve bitiş tarihini dahil ederek örnekleri üretir',()=>{
    const event={id:'weekly',tur:'ders' as const,baslik:'Haftalık ders',tarih:'2026-01-05',baslangic:'20:00',durum:'planlandi' as const,hatirlatmaYok:true,tekrar:{tur:'haftalik' as const,gunler:[0,2],bitisTarihi:'2026-01-14'}};
    expect(expandEvents([event],'2026-01-01','2026-01-20').map(e=>e.tarih)).toEqual(['2026-01-05','2026-01-07','2026-01-12','2026-01-14']);
    expect(expandEvents([{...event,tekrar:{...event.tekrar,bitisTarihi:undefined}}],'2026-01-10','2026-01-16').map(e=>e.tarih)).toEqual(['2026-01-12','2026-01-14']);
  });

  it('faaliyet formunda haftalık günleri ve isteğe bağlı bitişi saklar',async()=>{
    const user=userEvent.setup();render(<App/>);
    const start=new Date();start.setHours(12,0,0,0);const end=new Date(start);end.setDate(end.getDate()+14);
    const toDate=(d:Date)=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
    const labels=['Pt','Sa','Ça','Pe','Cu','Ct','Pa'],startDay=(start.getDay()+6)%7,otherDay=(startDay+2)%7;
    await user.click(screen.getByRole('button',{name:'Yeni faaliyet ekle'}));
    await user.type(screen.getByLabelText('Başlık'),'Haftalık faaliyet');
    await user.click(screen.getByRole('checkbox',{name:'Haftada tekrarla'}));
    await user.click(screen.getByRole('button',{name:`Tekrar günü ${labels[otherDay]}`}));
    fireEvent.change(screen.getByLabelText(/Bitiş tarihi/),{target:{value:toDate(end)}});
    await user.click(screen.getByRole('button',{name:'Kaydet'}));
    await waitFor(()=>{
      const stored=JSON.parse(localStorage.getItem('hizmet-takvimi-v1')||'{}');
      expect(stored.faaliyetler).toHaveLength(1);
      expect(stored.faaliyetler[0].tekrar).toEqual({tur:'haftalik',gunler:[startDay,otherDay].sort((a,b)=>a-b),bitisTarihi:toDate(end)});
    });
    expect(screen.getByRole('checkbox',{name:'Haftada tekrarla'})).toBeChecked();
  });

  it('iCalendar tekrarlanan her tarih için ayrı etkinlik kimliği üretir',()=>{
    const event={id:'repeat-ics',tur:'ders' as const,baslik:'Haftalık ders',tarih:'2026-01-05',baslangic:'20:00',durum:'planlandi' as const,hatirlatmaYok:true,tekrar:{tur:'haftalik' as const,gunler:[0,2]}};
    const instances=expandEvents([event],'2026-01-05','2026-01-07'),ics=makeIcs(instances);
    expect(ics.match(/UID:/g)).toHaveLength(2);
    expect(ics).toContain('UID:repeat-ics-2026-01-05@hizmet-takvimi.local');
    expect(ics).toContain('UID:repeat-ics-2026-01-07@hizmet-takvimi.local');
  });

  it('tekrarlanan faaliyeti Bugün, Yarın ve Takvim ekranlarında doğru tarihlerde gösterir',async()=>{
    const now=new Date();now.setHours(12,0,0,0);
    const weekStart=new Date(now);weekStart.setDate(weekStart.getDate()-((weekStart.getDay()+6)%7));
    const toDate=(d:Date)=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
    const todayDay=(now.getDay()+6)%7,tomorrow=new Date(now);tomorrow.setDate(tomorrow.getDate()+1);
    const data={...blankData,faaliyetler:[{id:'weekly-flow',tur:'ders' as const,baslik:'Haftalık plan',tarih:toDate(weekStart),baslangic:'20:15',durum:'planlandi' as const,hatirlatmaYok:true,tekrar:{tur:'haftalik' as const,gunler:[todayDay,(todayDay+1)%7],bitisTarihi:toDate(new Date(tomorrow.getTime()+7*86400000))}}]};
    localStorage.setItem('hizmet-takvimi-v1',JSON.stringify(data));
    const user=userEvent.setup();render(<App/>);
    expect(screen.getAllByText('Haftalık plan').length).toBeGreaterThan(0);
    const todayCard=screen.getAllByRole('button',{name:/20:15/}).find(button=>button.className==='event-main');
    expect(todayCard).toBeTruthy();await user.click(todayCard!);
    expect(screen.getByText('Bugün · 20:15')).toBeInTheDocument();
    await user.click(screen.getByRole('button',{name:'Kapat'}));
    await user.click(screen.getAllByRole('button',{name:/20:15/}).find(button=>button.className==='tomorrow-row')!);
    expect(screen.getByText(`${formatDate(toDate(tomorrow),{weekday:'long',day:'numeric',month:'long'})} · 20:15`)).toBeInTheDocument();
    await user.click(screen.getByRole('button',{name:'Kapat'}));
    await user.click(screen.getByRole('button',{name:'Takvim'}));
    expect(screen.getAllByText('Haftalık plan').length).toBeGreaterThan(0);
    expect(screen.getByRole('button',{name:'Ders'})).toHaveAttribute('aria-pressed','false');
  });

});
