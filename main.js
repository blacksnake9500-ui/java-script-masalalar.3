const masala1 = document.querySelector(".masala1");
const masala2 = document.querySelector(".masala2");
const masala3 = document.querySelector(".masala3");
const masala4 = document.querySelector(".masala4");
const masala5 = document.querySelector(".masala5");
const masala6 = document.querySelector(".masala6");
const masala7 = document.querySelector(".masala7");
const masala8 = document.querySelector(".masala8");
const masala9 = document.querySelector(".masala9");
const masala10 = document.querySelector(".masala10");
const masala11 = document.querySelector(".masala11");
const masala12 = document.querySelector(".masala12");
const masala13 = document.querySelector(".masala13");
const masala14 = document.querySelector(".masala14");
const masala15 = document.querySelector(".masala15");
const masala16 = document.querySelector(".masala16");
const masala17 = document.querySelector(".masala17");
const masala18 = document.querySelector(".masala18");
const masala19 = document.querySelector(".masala19");
const masala20 = document.querySelector(".masala20");

// ```
// JavaScript Ternary Operator Mashqlari (20 ta)
// let result = age >= 18 ? "Voyaga yetgan" : "Voyaga yetmagan";
// Ternary operator:
// shart ? qiymat1 : qiymat2
// 1. Musbat yoki manfiy
// let num = -7;
// Natija:
// "Musbat" yoki "Manfiy"

masala1.addEventListener("click", () => {
  let son = +prompt("sonni musbat yoki manfiyligi");
  son > 0 ? alert("Musbat") : alert("Manfiy");
});

// 2. Juft yoki toq
// let num = 12;
// Natija:
// "Juft" yoki "Toq"

masala2.addEventListener("click", () => {
  let son2 = prompt("Sonni juft yoki toqligi");
  son2 % 2 == 0 ? alert("juft") : alert("toq");
});

// 3. Nol yoki nol emas
// let num = 0;
// Natija:
// "Nol" yoki "Nol emas"

masala3.addEventListener("click", () => {
  let nol = prompt("nol yoki nol emas");
  nol == 0 ? alert("Nol") : alert("nol emas");
});

// 4. Voyaga yetganmi
// let age = 18;
// Natija:
// "Voyaga yetgan"
// "Voyaga yetmagan"

masala4.addEventListener("click", () => {
  let age = prompt("Yoshingiz");
  age > 18 || age == 18
    ? alert("Siz voyaga yetgansiz")
    : alert("Siz kichkinasiz");
});

// 5. Ikki sonning kattasi
// let a = 10;
// let b = 25;
// Natija:
// katta son

masala5.addEventListener("click", () => {
  let a5 = prompt("1-son");
  let b5 = prompt("2-son");

  a5 > b5 ? alert(`1-son ${a5} katta`) : alert(`2-son ${b5} katta`);
  a5 == b5 ? alert("Ular teng") : console.log(salom);
});

// 6. Parol tekshirish
// let password = "admin123";
// Natija:
// "To‘g‘ri"
// "Noto‘g‘ri"

masala6.addEventListener("click", () => {
  let parol = prompt("parolni kiriting");
  parol == "admin123" ? alert("To'g'ri") : alert("Noto'g'ri");
});

// 7. Baho natijasi
// let score = 45;
// Natija:
// "O‘tdi"
// "Yiqildi"

masala7.addEventListener("click", () => {
  let score = prompt("Imtihon natijasi");
  score > 70 || score == 70 ? alert("O'tdi") : alert("O'tmadi");
});

// 8. Havo holati
// let temp = 32;
// Natija:
// "Issiq"
// "Sovuq"

masala8.addEventListener("click", () => {
  let temp = prompt("Havo temperaturasi");
  temp > 17 || temp == 17 ? alert("Havo issiq") : alert("Havo sovuq");
});

// 9. String bo‘shmi
// let text = "";
// Natija:
// "Bo‘sh"
// "Matn bor"

masala9.addEventListener("click", () => {
  let text = prompt("Matn kiriting");
  text.trim() ? alert("Matn bor") : alert("Bo'sh");
});

// 10. Internet tezligi
// let speed = 120;
// Natija:
// "Tez"
// "Sekin"

masala10.addEventListener("click", () => {
  let speed = prompt("Internet tezligi");
  speed > 50 || speed == 50 ? alert("Internet tez") : alert("Internet sekin");
});

// 11. Talaba grantdami
// let grade = 90;
// Natija:
// "Grant"
// "Kontrakt"

masala11.addEventListener("click", () => {
  let grade = prompt("Imtihin bahosi");
  grade > 90 || grade == 90 ? alert("Grant") : alert("Kontrakt");
});

// 12. Telefon quvvati
// let battery = 15;
// Natija:
// "Quvvat kam"
// "Quvvat yetarli"

masala12.addEventListener("click", () => {
  let baterry = prompt("Telefon quvvati");
  baterry > 20 || baterry == 20
    ? alert("Telefonni zaryadi ko'p")
    : alert("Quvvati kam");
});

// 13. Son 100 dan katta yoki kichik
// let num = 150;
// Natija:
// "Katta"
// "Kichik"

masala13.addEventListener("click", () => {
  let numbers = prompt("son");
  numbers < 100 || numbers == 100 ? alert("Kichik") : alert("Katta");
});

// 14. Login tekshirish
// let username = "admin";
// Natija:
// "Xush kelibsiz"
// "Login noto‘g‘ri"

masala14.addEventListener("click", () => {
  let username = prompt("Loginni kiriting");
  username == "admin" ? alert("Xush kelibsiz") : alert("Login noto'g'ri");
});

// 15. Chegirma mavjudmi
// let total = 600000;
// Natija:
// "Chegirma bor"
// "Chegirma yo‘q"

masala15.addEventListener("click", () => {
  let total = prompt("Narx");
  total > 600000 ? alert("Cheigrma bor") : alert("Chegirma yo'q");
});

// 16. Mashina tezligi
// let speed = 90;
// Natija:
// "Tezlik oshgan"
// "Normal"

masala16.addEventListener("click", () => {
  let radar = prompt("Mashina tezligi");
  radar > 60 || radar == 60 ? alert("Tezlik oshgan") : alert("Normal");
});

// 17.

// 18. Email tekshiruvi
// let email = "test@gmail.com";
// Natija:
// "Valid"
// "Invalid"
// Maslahat: includes("@") ishlating.

masala18.addEventListener("click", () => {
  let email = prompt("Elektron pochtani kiriting");
  email == "blacksnake9500@gmail.com"
    ? alert("Email to'g'ri")
    : alert("Email notog'ri");
});

// 19. Ish vaqti
// let hour = 14;
// Natija:
// "Ish vaqti"
// "Dam olish vaqti"

masala19.addEventListener("click", () => {
  let hour = prompt("Ish vaqti");
  hour > 0 && hour < 7 ? alert("Dam olish vaqti") : alert("ISh vaqti");
});

// 20. VIP foydalanuvchi
// let isVip = true;
// Natija:
// "VIP user"
// "Oddiy user"
// Namuna yechim
// let age = 20;

masala20.addEventListener("click", () => {
  let vip = prompt("VIP uchun parol");
  vip == "vip" ? alert("Siz VIP") : alert("Oddiy foydalanuvchi");
});

// let result = age >= 18 ? "Voyaga yetgan" : "Voyaga yetmagan";

// console.log(result);
// ```
