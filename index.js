let pasta = 0
let pizza = 0
let burger = 0
let salad = 0
let data;

async function fetchData () {
  try {
    let response = await fetch('main.json', {
      method: 'get'
    })
    data = await response.json()

    data.forEach((item, index) => {
      document.getElementById(`name${index}`).innerText = item.Name
      document.getElementById(`in${index}`).innerText = item.Ingredients
      document.getElementById(`cost${index}`).innerText = item.Cost + ' تومان'
    })
  } catch (error) {
    console.log(error)
  } finally {
    console.log('fetch data is over')
  }
}

fetchData()

function setfoods (food) {
    document.getElementById("pa").style.display = "block"
    document.getElementById("b").style.display = "block"
    document.getElementById("pi").style.display = "block"
    document.getElementById("s").style.display = "block"
  if (food == 'pizza') {
    pizza += 1
    document.getElementById("pi").innerHTML = `${pizza} عدد پیتزا مارگاریتا &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ${pizza * parseInt(data[2].Cost)} تومان`
  } else if (food == 'burger') {
    burger += 1
    document.getElementById("b").innerHTML = `${burger} عدد برگر دوبل &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ${burger * parseInt(data[1].Cost)} تومان`
  } else if (food == 'salad') {
    salad += 1
    document.getElementById("s").innerHTML = `${salad} عدد سالاد سزار &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ${salad * parseInt(data[3].Cost)} تومان`
  } else {
    pasta += 1
    document.getElementById("pa").innerHTML = `${pasta} عدد پاستا آلفردو &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ${pasta * parseInt(data[0].Cost)} تومان`
  }
  let lastcost = pizza * parseInt(data[2].Cost) + pasta * parseInt(data[0].Cost) + burger * parseInt(data[1].Cost) + salad * parseInt(data[3].Cost)
  document.getElementById("sc").innerHTML = `مجموع: ${lastcost} تومان`
  document.getElementById("sc").style.color = "black"
  document.getElementById("sc").style.fontSize = "18px"
}
