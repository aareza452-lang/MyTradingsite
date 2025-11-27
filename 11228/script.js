// لیست کوین‌هایی که می‌خوای نمایش بدی (شناسه coinGecko)
const coins = [
    { id: 'bitcoin', label: 'Bitcoin (BTC)' },
    { id: 'ethereum', label: 'Ethereum (ETH)' },
    { id: 'binancecoin', label: 'BNB' },
    { id: 'ripple', label: 'XRP' },
    { id: 'tether', label: 'USDT' }
];

const widget = document.getElementById('prices-widget');

function createPlaceholder() {
    widget.innerHTML = '';
    coins.forEach(c=>{
        const div = document.createElement('div');
        div.className = 'price-card';
        div.innerHTML = <h4>${c.label}</h4><div class="price-value">--</div><div class="muted">USD</div>;
        widget.appendChild(div);
    });
}

async function fetchPrices(){
    try {
        const ids = coins.map(c=>c.id).join(',');
        const url = https://api.coingecko.com/api/v3/simple/price?ids=${ids}&vs_currencies=usd,eur;
        const res = await fetch(url);
        const data = await res.json();

        // پاک و دوباره پر کن
        widget.innerHTML = '';
        coins.forEach(c=>{
            const priceUSD = data[c.id] && data[c.id].usd ? data[c.id].usd : null;
            const priceEUR = data[c.id] && data[c.id].eur ? data[c.id].eur : null;

            const div = document.createElement('div');
            div.className = 'price-card';
            div.innerHTML = 
                <h4>${c.label}</h4>
                <div class="price-value">${priceUSD !== null ? '$' + numberWithCommas(priceUSD) : 'N/A'}</div>
                <div class="muted">${priceEUR !== null ? '€' + numberWithCommas(priceEUR) : ''}</div>
            ;
            widget.appendChild(div);
        });
    } catch (err) {
        console.error('خطا در گرفتن قیمت‌ها:', err);
        widget.innerHTML = '<p class="muted">خطا در دریافت قیمت‌ها. دوباره تلاش کن.</p>';
    }
}

function numberWithCommas(x){
    if(x === null || x === undefined) return x;
    return x.toLocaleString('en-US', {maximumFractionDigits: 2});
}

// init
createPlaceholder();
fetchPrices();
// آپدیت هر 30 ثانیه
setInterval(fetchPrices, 30000);
const toggleBtn = document.getElementById("theme-toggle");

// بارگذاری اولیه تم از LocalStorage
if(localStorage.getItem("theme") === "dark"){
  document.body.classList.add("dark-mode");
}

// سوییچ تم با کلیک روی آیکون
toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  if(document.body.classList.contains("dark-mode")){
    localStorage.setItem("theme","dark");
  } else {
    localStorage.setItem("theme","light");
  }
});