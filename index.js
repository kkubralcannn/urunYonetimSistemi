//Ürün Yönetimi Sistemi

//Aşağıda verilen diziler kullanılarak bir ürün yönetim sistemi oluşturulacaktır.
//Kullanıcı etkileşimleri prompt ile sağlanacak ve işlemler fonksiyonlar aracılığıyla gerçekleştirilecektir.

let urunler = ["Elma", "Muz", "Portakal"];
let stok = [100, 50, 75];
let fiyatlar = [3, 2, 4];

//1-ürünleri listele

const urunListele = () => {
    console.log("ÜRÜNLER LİSTESİ")
    for (let anlikDiziElemani of urunler) { // urunlerı yenı bır dızıye for ile tek tek atıp ekrana bastıgı ıcın alt alta yazdı.(video)
        console.log(anlikDiziElemani);
    }
}
urunListele();


//2-ürün ve fiyatları yan yana lıstele
const urunFiyatListele = () => {
    for (i = 0; i < urunler.length; i++) {
        console.log(`${urunler[i]} - ${fiyatlar[i]} TL `);

    }
}
urunFiyatListele();


//3- ürün fiyatını güncelle
const urunFiyatiniGuncelle = () => {
    let urun = prompt("lütfen güncellemek istediğiniz ürün adini giriniz");
    let yeniFiyat = parseInt(prompt("lütfen güncellemek istediğiniz ürün fiyatini giriniz"));
    for (let i = 0; i < urunler.length; i++) {
        if (urun == urunler[i]) {
            fiyatlar[i] = yeniFiyat;
            console.log(`${urun} un yeni fiyatı : ${yeniFiyat} TL`);
            console.log(urunler.toString());
            console.log(fiyatlar.toString());
        }
    }
}
urunFiyatiniGuncelle();


//4-Stok ekle cıkar.
const stokEkleCikar = () => {
    let urun = prompt("lütfen stok bilgisi güncellemek istediğiniz ürün adini giriniz");
    let miktar = parseInt(prompt("lütfen stok miktarini kg cinsinden giriniz"));
    for (let i = 0; i < urunler.length; i++) {
        if (urun == urunler[i]) {
            if (miktar > 0) {
                miktar = stok[i] + miktar;
                stok[i] = miktar;
            } else {
                miktar = stok[i] + miktar;
                stok[i] = miktar;
            }
        }
    }
    console.log(`${urun} stok güncellendi. Yeni stok :  ${miktar}`);
    console.log(stok.toString());
}
stokEkleCikar();


//5-alınan urunlerın toplam fıyatını hesapla
const alinanUrunFiyati = () => {
    let toplamFiyat = 0;
    let sayi = parseInt(prompt("lütfen kaç ürün alacaginizi belirtiniz"));
    let urun1 = [];
    let kilogram1 = [];
    for (let i = 1; i <= sayi; i++) {
        let urun = prompt("lütfen almak istediğiniz ürünü giriniz : ");
        urun1.push(urun);
        let kilogram = parseFloat(prompt("lütfen almak istediğiniz kadar miktari kg olarak giriniz : "));
        kilogram1.push(kilogram);
        console.log(`${urun} : ${kilogram} kg`);
    }

    for (let i = 0; i <= urun1.length; i++) {
        if (urun1[i] === urunler[i]) {
            toplamFiyat = toplamFiyat + (fiyatlar[i] * kilogram1[i]);
        }
    }
    console.log(`Toplam Tutar :  ${toplamFiyat}`);

}
alinanUrunFiyati();


//stok bilgilerini güncelle
// kullanıcının satın aldıgı urunlerı stoktan duşme
const stokGuncelle = () => {
    let sayi = parseInt(prompt("lütfen kaç ürün alacaginizi belirtiniz"));
    let urun1 = [];
    let kilogram1 = [];
    for (let i = 1; i <= sayi; i++) {
        let urun = prompt("lütfen almak istediğiniz ürünü giriniz : ");
        urun1.push(urun);
        let kilogram = parseFloat(prompt("lütfen almak istediğiniz kadar miktari kg olarak giriniz : "));
        kilogram1.push(kilogram);
        console.log(`${urun} : ${kilogram} kg`);
    }
    for (let i = 0; i < urun1.length; i++) {
        if (urun1[i] === urunler[i]) {
            stok[i] = stok[i] - kilogram1[i];
            console.log(`${urun1[i]} yeni stok: ${stok[i]}`)
        }
    }

}
stokGuncelle();


//kampanya fonksiyonu indirim uygula
const indirimUygula = () => {

    let urun = prompt("lütfen indirim uygulanicak ürün adini giriniz");
    let indirimOrani = parseInt(prompt("lütfen indirim oraninin yüzde kaç istediğinizi giriniz"));
    let miktar = 0;
    for (let i = 0; i < urunler.length; i++) {
        if (urun == urunler[i]) {
            miktar = fiyatlar[i] - (fiyatlar[i] * indirimOrani) / 100;
        }
    }
    console.log(`${urun} nnin yeni indirimli fiyati :${miktar} TL'dir.`)

}
indirimUygula();






