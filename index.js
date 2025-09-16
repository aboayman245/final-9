let Phone = ["Redmi", "Samsung", "Iphon 12", "Iphon 13"];
let Prices = ["250", "300", "700", "900"];
let Qty = ["9", "4", "2", "4"];

function ShowePhone() {
  console.clear();
  console.table(Phone);
  console.table(Prices);
  console.table(Qty);
}

function AddPhone() {
  let PhoneName = prompt("Enter Add Phone");
  let PricesPhone = +prompt("Enter Prices Phone");
  let QtyPhone = +prompt("Enter Qty Phone");
  Phone.push(PhoneName);
  Prices.push(PricesPhone);
  Qty.push(QtyPhone);
  ShowePhone();
}

function DeletePhone() {
  let PhoneIndex = +prompt("Enter Index Phone");
  let PricesIndex = +prompt("Enter Index Prices Phone");
  let QtyIndex = +prompt("Enter Index Qty Phone");
  Phone.splice(PhoneIndex, 1);
  Prices.splice(PricesIndex, 1);
  Qty.splice(QtyIndex, 1);
  ShowePhone();
}

function UpdatePhone() {
  let updatePhone = prompt("Enter Update Phon");
  let PricesPhone = +prompt("Enter Updet Prisec Phone");
  let QtyPhone = +prompt("Enter Update Qty Phone");
  Phone.push(updatePhone);
  Prices.push(PricesPhone);
  Qty.push(QtyPhone);
  ShowePhone();
}
