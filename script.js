let sayilar = [];

function sayiEkle() {
    let input = document.getElementById("sayiInput");
    let sayi = Number(input.value);

    if (sayilar.length >= 10) {
        document.getElementById("bilgi").textContent =
            "10 sayı girildi.";
        return;
    }

    sayilar.push(sayi);
    input.value = "";

    document.getElementById("bilgi").textContent =
        (10 - sayilar.length) + " sayı daha girebilirsiniz.";
}

function sonucuTemizle() {
    document.getElementById("sonuc").innerHTML = "";
}

function enBuyuk() {
    sonucuTemizle();
    let max = Math.max(...sayilar);
    listeyeEkle("En büyük sayı: " + max);
}

function enKucuk() {
    sonucuTemizle();
    let min = Math.min(...sayilar);
    listeyeEkle("En küçük sayı: " + min);
}

function ortalama() {
    sonucuTemizle();
    let toplam = 0;

    for (let i = 0; i < sayilar.length; i++) {
        toplam += sayilar[i];
    }

    let ort = toplam / sayilar.length;
    listeyeEkle("Ortalama: " + ort);
}

function ciftler() {
    sonucuTemizle();
    for (let i = 0; i < sayilar.length; i++) {
        if (sayilar[i] % 2 === 0) {
            listeyeEkle(sayilar[i]);
        }
    }
}

function tekler() {
    sonucuTemizle();
    for (let i = 0; i < sayilar.length; i++) {
        if (sayilar[i] % 2 !== 0) {
            listeyeEkle(sayilar[i]);
        }
    }
}

function listeyeEkle(metin) {
    let li = document.createElement("li");
    li.textContent = metin;
    document.getElementById("sonuc").appendChild(li);
}