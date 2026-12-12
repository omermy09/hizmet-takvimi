export type Tur='ders'|'hizmet'|'mesveret'|'ziyaret'|'faaliyet';
export type KatilimDurumu='davetli'|'gelecek'|'belki'|'gelmeyecek'|'geldi';
export type Rol='talebe'|'misafir'|'okuyucu'|'ikramci'|'sorumlu';
export interface Kisi {id:string;adSoyad:string;telefon?:string;mahalle?:string;etiket:'vakif'|'talebe'|'misafir';not?:string;olusturmaTarihi:string}
export interface Faaliyet {id:string;tur:Tur;baslik:string;tarih:string;baslangic:string;bitis?:string;yer?:string;sorumluId?:string;durum:'planlandi'|'oldu'|'iptal';not?:string;hatirlatmaYok:boolean;hatirlatma?:{tur:'gunOnce'|'saatOnce'|'ozel';dakikaOnce?:number;saat?:string};tekrar?:{tur:'haftalik';gunler:number[];bitisTarihi?:string}}
export interface Katilimci {id:string;faaliyetId:string;kisiId:string;rol:Rol;durum:KatilimDurumu}
export interface Ikram {id:string;faaliyetId:string;ad:string;getirenKisiId?:string;miktar?:string;durum:'planlandi'|'alindi';not?:string}
export interface Ders {faaliyetId:string;kitap:string;kisim?:string;baslangicSayfa?:number;bitisSayfa?:number;okuyucuId?:string;ozet?:string}
export interface MesveretGrubu {id:string;ad:string;aciklama?:string;renk?:string;arsiv:boolean}
export interface GundemMaddesi {id:string;grupId:string;baslik:string;aciklama?:string;oncelik:'dusuk'|'normal'|'yuksek';durum:'acik'|'kararVerildi'|'ertelendi';olusturma:string;tasinmaSayisi:number;sonKonusmaTarihi?:string}
export interface MesveretKaydi {id:string;grupId:string;faaliyetId?:string;tarih:string;saat?:string;katilimOzeti?:string;notlar?:string;maddeIdleri:string[];konusulanMaddeIdleri?:string[]}
export interface Karar {id:string;gundemMaddesiId:string;mesveretKaydiId:string;kararMetni:string;sorumluKisiId?:string;terminTarih?:string;durum:'acik'|'tamamlandi'}
export interface Ayar {adSoyad?:string;tema:'sistem'|'acik'|'koyu';anaRenk:string;turRenkleri:Record<Tur,string>;brifingAktif:boolean;brifingSaat:string;haftalikOzetAktif:boolean;whatsappSablonu:string;sonHatirlatmalar:string[]}
export interface Data {kisiler:Kisi[];faaliyetler:Faaliyet[];katilimcilar:Katilimci[];ikramlar:Ikram[];dersler:Ders[];gruplar:MesveretGrubu[];maddeler:GundemMaddesi[];mesveretKayitlari:MesveretKaydi[];kararlar:Karar[];ayar:Ayar}
