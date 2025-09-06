let pasta = 0
let pizza = 0
let burger = 0
let salad = 0
let data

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
  if (food == 'pizza') {
    pizza += 1
  } else if (food == 'burger') {
    burger += 1
  } else if (food == 'salad') {
    salad += 1
  } else {
    pasta += 1
  }
  let lastcost = pizza * parseInt(data[2].Cost) + pasta * parseInt(data[0].Cost) + burger * parseInt(data[1].Cost) + salad * parseInt(data[3].Cost)
  console.log(lastcost)
}
