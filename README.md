# Talabalar hisoboti — o'qituvchi jurnali (veb)

Elementar programming · Loyiha 5. Talabalar va ularning baholari: o'rtacha ball,
eng yaxshi talaba, o'chirish. Sof HTML, CSS va JavaScript — kutubxonasiz.

## Ishga tushirish

`index.html` faylini brauzerda ochish kifoya. Server orqali:

```bash
cd talabalar_hisoboti
python3 -m http.server 8000
# brauzerda: http://localhost:8000
```

## Imkoniyatlar

- **Qo'shish** — ism, baholar soni (1–10), har baho (1–5). Son kiritilganda baho
  maydonlari o'zi paydo bo'ladi.
- **Hisobot** — raqamlangan jadval, baholar, o'rtacha (2 xonali kasr) va ustunli
  diagramma.
- **Eng yaxshi talaba** — eng katta o'rtacha; teng bo'lsa — birinchisi.
- **O'chirish** — ro'yxatdagi raqam bo'yicha.
- **Tozalash (0)** — ro'yxat va xatolar hisobini nolga qaytaradi.

O'ng panelda **Menyu** (1–4, 0) va **Dastur chiqishi** bor: u yerda xabarlar
konsol dasturi bilan aynan bir xil matnda chiqadi.

## Chiqadigan matnlar

| Holat | Matn |
|---|---|
| Talaba qo'shildi | `Talaba qo'shildi.` |
| Hisobot satri | `1. Ali - o'rtacha baho: 4.67 (3 ta baho)` |
| Eng yaxshi talaba | `Eng yaxshi talaba: Vali (5.00)` |
| O'chirildi | `O'chirildi.` |
| Bo'sh ro'yxat | `Ro'yxat bo'sh` |

## Xatolar

Har bir xato `throw` qilinadi va `Xato: ...` ko'rinishida chiqariladi. Amal bekor
bo'ladi, dastur ishlashda davom etadi.

| Holat | Xabar |
|---|---|
| Raqam o'rniga harf / bo'sh qator | `Xato: Son kiriting!` |
| Oraliqdan tashqarida | `Xato: Son A dan B gacha bo'lishi kerak!` |
| Ism bo'sh | `Xato: Ism kiriting!` |
| Bo'sh ro'yxatda eng yaxshi / o'chirish | `Xato: Ro'yxat bo'sh!` |
| Mavjud bo'lmagan raqam | `Xato: Bunday raqam yo'q!` |

## Testlar

| Test | Nima tekshiriladi | Kutilgan natija |
|---|---|---|
| 1 | Ali, 3 baho: 5, 4, 5 | `1. Ali - o'rtacha baho: 4.67 (3 ta baho)` |
| 2 | Ali (4.67) va Vali (5.00) | `Eng yaxshi talaba: Vali (5.00)` |
| 3 | Bo'sh ro'yxatda eng yaxshi | `Xato: Ro'yxat bo'sh!` va `Ro'yxat bo'sh` |
| 4 | Yagona talabani o'chirish | `O'chirildi.` va `Ro'yxat bo'sh` |
| 5 | Baho 7 (oraliq 1–5) | `Xato: Son 1 dan 5 gacha bo'lishi kerak!` |
| 6 | 1 talaba bor, 5-ni o'chirish | `Xato: Bunday raqam yo'q!` |

## Tuzilish

```
talabalar_hisoboti/
├── index.html   — sahifa tuzilishi: menyu, forma, hisobot, panel
├── styles.css   — dizayn va moslashuvchan ko'rinish
├── app.js       — mantiq: ortacha(), engYaxshi(), o'chirish, xatolar
└── README.md    — shu fayl
```

## Keyingi reja

- O'rtacha bo'yicha saralash.
- Faylga saqlash va CSV eksport.
