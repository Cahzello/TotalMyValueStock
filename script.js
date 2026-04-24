setTimeout(() => {
  value = document.querySelectorAll("#ownedTab")
  ownedValue = 0

  for (x of value) {
    duit = x.firstChild.innerText
    let clean = duit.replace(/\D/g, "")
    ownedValue += parseInt(clean)
    console.log(clean)
  }

  const usd = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(ownedValue);

  console.log(usd)

  wadah = document.querySelector("#stockmarketroot > div > :nth-child(2) > :nth-child(1)")

  wadahParagraf = document.createElement("h4")
  wadahParagraf.classList.add("title___rhtB4")
  wadahParagraf.innerText = usd

  wadah.appendChild(wadahParagraf)
}, 2000)
