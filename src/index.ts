let title: string = "Мастер и Маргарита";
let author: string = "Михаил Булгаков";
let isAvailable: boolean = false;

function getBookInfo(title: string, author: string): string{
    return `${title} — ${author}`;
}
const getAvailabilityMessage = (isAvailable: boolean):string => {
    if (isAvailable) {
        return "Книга доступна";
    }
    else
        return "Книга выдана";
}

console.log(getBookInfo(title, author));
console.log(getAvailabilityMessage(true));
console.log(getAvailabilityMessage(false));
