const Country_url = "https://api.exchangerate-api.com/v4/latest";
let dropdown = document.querySelectorAll(".dropdown select");
let btn = document.querySelector("form button")
let Fromcurr = document.querySelector(".From select");
let Tocurr = document.querySelector(".To select");
let msg = document.querySelector(".msg");


let flagchange = (element) => {
    let code = element.value;
    let countrycode = countryList[code];
    let src = `https://flagsapi.com/${countrycode}/flat/64.png`;
    let img = element.parentElement.querySelector("img");
    img.src = src;

}

for (let select of dropdown) {
    for (code in countryList) {
        let option = document.createElement("option");
        option.innerText = code;
        option.value = code;
        if (select.name === "From" && code === "USD") {
            option.selected = "selected";
        } else if (select.name === "To" && code === "INR") {
            option.selected = "selected";
        }
        select.append(option);

    }
    select.addEventListener("change", (evt) => {
        flagchange(evt.target);
    })


}
let updateExchangeRate = async () => {
    let amount = document.querySelector("input");
    if (amount.value === "" || amount.value < 1) {
        amount.value = 1;
    }
    const URL = `${Country_url}/${Fromcurr.value}`;
    let response = await fetch(URL);
    let data = await response.json();
    let rate = data.rates[Tocurr.value];
    let finalAmount = amount.value * rate;
    msg.innerText =
        `${amount.value} ${Fromcurr.value} = ${finalAmount.toFixed(2)} ${Tocurr.value}`;
};
btn.addEventListener("click", async (evt) => {
    evt.preventDefault();
    updateExchangeRate();
});
window.addEventListener("load", () => {
    updateExchangeRate();
});