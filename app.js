// let price = +prompt("go'sht narxi");
// let xabar = (price <= 200000 && "ma'qul") || "qimmat";
// console.log(xabar);

// let son = +prompt("sonni kiriting")
// if (son ==0) {
//     console.log("bu nolga teng")
// } else if ( son%3==0 && son%5==0) {
//     console.log("beshgayam uchgayam bolinadi")

// } else if ( son%3==0) {
//     console.log("bu 3ga bolinadi")
// } else ( son%5==0) {
//     console.log("beshga bolinadi")
// }

// let son = +promt("ball yozing");
// if (son>100|| son==0){
//     console.log("xato")
// }
// else if ( son>=85){
//     console.log(alo)
// }
// else if ( son>=70){
//     console.log("yaxshi")
// } else if (son>=56){
//     console.log("qoniqarli")
// } else (son<=55){
//     console.log("yomon")
// }
//========================================================================
// let son = +prompt("son");
// if (son > 0) {
//   console.log("musbat");
// } else if (son == 0) {
//   console.log("nol");
// } else if (son < 0) {
//   console.log("manfiy");
// } else {
//   console.log("raqam xato");
// }

// ===============================================================================

// 1. Yoshni tekshirish
// • Foydalanuvchidan yoshini so‘rang.
// • Agar yoshi 18 yoki undan katta bo‘lsa, “Siz voyaga yetgansiz” chiqaring.
// • Aks holda “Siz hali voyaga yetmagansiz” chiqaring.

// let yosh =+prompt("yoshingiz nechada")
// if (yosh >= 18) {
//   console.log("Siz voyaga yetgansiz");
// } else {
//   console.log("Siz hali voyaga yetmagansiz");
// }

// ==============================================================================
// 2. Juft yoki toq
// • Foydalanuvchidan son oling.
// • Agar son 2 ga qoldiqsiz bo‘linsa, “Juft son” chiqaring.
// • Aks holda “Toq son” chiqaring.

// let son = +prompt("son kiriting");
// if (son % 2 == 0) {
//   console.log("Juft son");
// } else {
//   console.log("Toq son");
// }

// ===================================================================================

// 3. Musbat yoki manfiy
// • Foydalanuvchidan son oling.
// • Agar son 0 dan katta bo‘lsa, “Musbat son”.
// • Aks holda “Manfiy yoki nol” chiqaring.

// let son = +prompt("son kiriting");
// if (son > 0) {
//   console.log("Musbat son");
// } else if (son < 0) {
//   console.log("Manfiy son");
// } else {
//   console.log("Nolga teng");
// }

// ========================================================================================
// 4. Parol tekshirish
// • Foydalanuvchidan parol so‘rang.
// • Agar parol “admin123” ga teng bo‘lsa, “Xush kelibsiz!”.
// • Aks holda “Parol noto‘g‘ri” chiqaring.

// let son = +prompt("Parolni kiriting");
// if(son == "admin123") {
//   console.log("Xush kelibsiz");
// } else {
//   console.log("Parol noto'g'ri");
// }

// ==========================================================================================

// 5. Imtihon natijasi
// • O‘quvchidan imtihon balini oling.
// • Agar ball 60 yoki undan yuqori bo‘lsa, “Siz imtihondan o‘tdingiz”.
// • Aks holda “Siz imtihondan o‘ta olmadingiz” chiqaring.

// let son = +prompt("imtihon bali");
// if (son >= 60) {
//   console.log("Siz imtihondan o'tdingiz");
// } else {
//   console.log("Siz imtihondan o'ta olmadingiz");
// }
// ===========================================================================================================
// 6. Do‘kon chegirmasi
// • Mahsulot narxini kiriting.
// • Agar narx 500 000 so‘mdan yuqori bo‘lsa, 10% chegirma bering.
// • Aks holda chegirma berilmasin.
// • Yakuniy narxni ekranga chiqaring.

// let son = +prompt("Mahsulot narxi");
// if (son >= 500000) {
//   chegirma = son / 10;
//   son -= chegirma;
//   console.log(son, "Sizga 10% chegirma berildi ");
// } else {
//   console.log(son, "chegirma mavjud emas");
// }
// =====================================================================================================================
// 7. Login va parol
// • Foydalanuvchidan login va parol so‘rang.
// • Login “admin” va parol “12345” bo‘lsa, “Admin panelga xush kelibsiz”.
// • Aks holda “Login yoki parol xato” chiqaring.

// let login = prompt("Loginni kiriting:");
// let parol = prompt("Parolni kiriting:");

// if (login === "admin" && parol === "12345") {
//     console.log("Admin panelga xush kelibsiz");
// } else if (login !== "admin" || parol !== "12345") {
//     console.log("Login yoki parol xato");
// }
// ==================================================================================================================
// 8. Bankomat
// • Foydalanuvchida 1 000 000 so‘m pul bor deb hisoblang.
// • Foydalanuvchidan yechib olmoqchi bo‘lgan summani so‘rang.
// • Agar summa mavjud puldan kam yoki teng bo‘lsa, pulni yeching.
// • Aks holda “Hisobingizda mablag‘ yetarli emas” chiqaring.

// let pul = 1000000;
// let summa = +prompt("Qancha pul yechmoqchisiz?");

// if (summa <= pul) {
//     pul = pul - summa;
//     console.log("Pul yechildi. Qolgan mablag': " , pul, " so'm");
// } else if (summa > pul) {
//     console.log("Hisobingizda mablag' yetarli emas");
// }
// =======================================================================================================================
// 9. Yetkazib berish xizmati
// • Buyurtma summasini kiriting.
// • Agar buyurtma 200 000 so‘m yoki undan yuqori bo‘lsa, yetkazib berish bepul.
// • Aks holda yetkazib berish uchun 20 000 so‘m qo‘shing.
// • Umumiy to‘lovni chiqaring.

// let buyurtma = +prompt("Buyurtma summasini kiriting:");

// if (buyurtma >= 200000) {
//   console.log("Yetkazib berish bepul.", "Umumiy to'lov: ", buyurtma, " so'm");
// } else if (buyurtma < 200000) {
//   buyurtma = buyurtma + 20000;
//   console.log(
//     "Yetkazib berish narxi: 20000 so'm",
//     "Umumiy to'lov: ",
//     buyurtma,
//     " so'm",
//   );
// }
// ============================================================================================================
// 10. Kino chiptasi
// • Foydalanuvchidan yoshini va chipta narxini so‘rang.
// • Agar yoshi 12 dan kichik bo‘lsa, chipta narxiga 50% chegirma bering.
// • Aks holda to‘liq narxni hisoblang.
// • Yakuniy narxni chiqaring.

// let yosh = +prompt("Yoshingizni kiriting:");
// let narx = +prompt("Chipta narxini kiriting:");

// if (yosh < 12) {
//   narx = narx / 2;
//   console.log("50% chegirma berildi.", "Yakuniy narx: ", narx, " so'm");
// } else if (yosh >= 12) {
//   console.log("Chegirma mavjud emas.", "Yakuniy narx: ", narx, " so'm");
// }
