const quotations = document.querySelector(".quotations");
const newQ = document.querySelector(".btn1");
const copyQ = document.querySelector(".btn2");

async function randomQuote() {
    try {
        const response = await fetch("https://api.kanye.rest");

        const data = await response.json();

        console.log(data);

        quotations.textContent = data.quote;

    } catch (error) {
        console.log("Something went wrong", error);
        quotations.textContent = "Unable to fetch quote.";
    }
}

newQ.addEventListener("click", randomQuote);

randomQuote();

copyQ.addEventListener("click", async () => {
    try {
        await navigator.clipboard.writeText(quotations.textContent);
        copyQ.textContent = "Copied!";
    } catch (error) {
        copyQ.textContent = "Copy failed";      // e.g. not HTTPS
    }
    setTimeout(() => {
        copyQ.textContent = "Copy";
    }, 1500);
});