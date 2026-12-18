let word = "早上";
console.log(sayHello(word));


word = "中午"
console.log(sayHello(word));
function sayHello(message) {
    let value = "";
    switch (message) {
        case "早上":
            value = "Good Morning!";
            break;
        case "中午":
            value = "Good afternoon!";
            break;
        case "晚上":
            value = "Good night!";
            break;
        default:
            value = "你沒告訴我時間";
    }
    return value;
}

