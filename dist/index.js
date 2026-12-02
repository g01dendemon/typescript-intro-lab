"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let title = "Мастер и Маргарита";
let author = "Михаил Булгаков";
let isAvailable = false;
function getBookInfo(title, author) {
    return `${title} — ${author}`;
}
const getAvailabilityMessage = (isAvailable) => {
    if (isAvailable) {
        return "Книга доступна";
    }
    else
        return "Книга выдана";
};
console.log(getBookInfo(title, author));
console.log(getAvailabilityMessage(true));
console.log(getAvailabilityMessage(false));
