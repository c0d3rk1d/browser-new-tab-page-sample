function updateDateTime() {
    const now = new Date();
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    const formattedDate = now.toLocaleDateString(undefined, options);
    const formattedTime = now.toLocaleTimeString();
    document.getElementById("date").innerText = `${formattedDate}`;
    document.getElementById("time").innerText = `${formattedTime}`;
}
setInterval(updateDateTime, 1000);
updateDateTime();

const quotes = [
    { text: "The best way to get started is to quit talking and begin doing.", author: "Walt Disney" },
    { text: "Don't let yesterday take up too much of today.", author: "Will Rogers" },
    { text: "It's not whether you get knocked down, it's whether you get up.", author: "Vince Lombardi" },
    { text: "If you are working on something exciting, it will keep you motivated.", author: "Steve Jobs" },
    { text: "Success is not final, failure is not fatal: It is the courage to continue that counts.", author: "Winston Churchill" }
];
const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
document.getElementById("quote").innerHTML = `"${randomQuote.text}"`;
document.getElementById("author").innerHTML = `- ${randomQuote.author}`;

const audio = document.getElementById('my-audio-player');
audio.textTracks[0].mode = "hidden";
audio.textTracks[0].addEventListener('cuechange', function () {
    if (this.activeCues[0]) {
        document.getElementById('subtitle-display').innerText = this.activeCues[0].text;
    }
});