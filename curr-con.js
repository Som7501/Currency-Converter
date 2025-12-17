document.addEventListener("DOMContentLoaded", fetchCurrencies);

    async function fetchCurrencies() {
      try {
        const response = await fetch('https://api.exchangerate-api.com/v4/latest/USD');
        const data = await response.json();
        const fromCurrencySelect = document.getElementById('fromCurrency');
        const toCurrencySelect = document.getElementById('toCurrency');

        Object.keys(data.rates).forEach(currency => {
          const option1 = document.createElement('option');
          const option2 = document.createElement('option');
          option1.value = option2.value = currency;
          option1.text = option2.text = currency;
          fromCurrencySelect.appendChild(option1);
          toCurrencySelect.appendChild(option2);
        });
      } catch (error) {
        alert('Failed to load exchange rates. Please try again later.');
      }
    }

    async function convertCurrency() {
      const amount = parseFloat(document.getElementById('amount').value);
      const fromCurrency = document.getElementById('fromCurrency').value;
      const toCurrency = document.getElementById('toCurrency').value;

      if (isNaN(amount) || amount <= 0) {
        document.getElementById('result').innerText = "Please enter a valid amount greater than zero";
        return;
      }

      try {
        const response = await fetch(`https://api.exchangerate-api.com/v4/latest/${fromCurrency}`);
        const data = await response.json();
        const rate = data.rates[toCurrency];
        const converted = (amount * rate).toFixed(2);
        document.getElementById('result').innerText = `Converted Amount: ${converted} ${toCurrency}`;
      } catch (error) {
        document.getElementById('result').innerText = "Conversion failed. Please try again.";
      }
    }