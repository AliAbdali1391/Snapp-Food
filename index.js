let pasta = 0
let pizza = 0
let burger = 0
let salad = 0
let data
let Time = 0
let fb = true
let sefarshat = [
  { food: 'pizza', number: 0 },
  { food: 'Pasta', number: 0 },
  { food: 'salad', number: 0 },
  { food: 'burger', number: 0 }
]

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
  document.getElementById('pa').style.display = 'block'
  document.getElementById('b').style.display = 'block'
  document.getElementById('pi').style.display = 'block'
  document.getElementById('s').style.display = 'block'
  if (food == 'pizza') {
    pizza++
    sefarshat[0].number++
    document.getElementById(
      'pi'
    ).innerHTML = `${pizza} عدد پیتزا مارگاریتا &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ${
      pizza * parseInt(data[2].Cost)
    } تومان`
  } else if (food == 'burger') {
    burger++
    sefarshat[3].number++
    document.getElementById(
      'b'
    ).innerHTML = `${burger} عدد برگر دوبل &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ${
      burger * parseInt(data[1].Cost)
    } تومان`
  } else if (food == 'salad') {
    salad++
    sefarshat[2].number++
    document.getElementById(
      's'
    ).innerHTML = `${salad} عدد سالاد سزار &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ${
      salad * parseInt(data[3].Cost)
    } تومان`
  } else {
    pasta++
    sefarshat[1].number++
    document.getElementById(
      'pa'
    ).innerHTML = `${pasta} عدد پاستا آلفردو &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ${
      pasta * parseInt(data[0].Cost)
    } تومان`
  }
  if (fb == true) {
    document.getElementById('sc').innerHTML = `مجموع: ${
      (90 / 100) *
      (pizza * parseInt(data[2].Cost) +
        pasta * parseInt(data[0].Cost) +
        burger * parseInt(data[1].Cost) +
        salad * parseInt(data[3].Cost))
    } تومان`
  } else {
    document.getElementById('sc').innerHTML = `مجموع: ${
      pizza * parseInt(data[2].Cost) +
      pasta * parseInt(data[0].Cost) +
      burger * parseInt(data[1].Cost) +
      salad * parseInt(data[3].Cost)
    } تومان`
  }
  document.getElementById('sc').style.color = 'black'
  document.getElementById('sc').style.fontSize = '18px'
  console.log(sefarshat)
}

function submit () {
  if (pasta == 0 && pizza == 0 && salad == 0 && burger == 0) {
    alert('لطفا غذایی را انتخاب کنید!')
    return
  } else {
    Time =
      pizza * parseInt(data[2].time) +
      pasta * parseInt(data[0].time) +
      burger * parseInt(data[1].time) +
      salad * parseInt(data[3].time)
    document.getElementById('sc').innerHTML = 'سبد شما خالی است'
    document.getElementById('sc').style.fontSize = '14px'
    document.getElementById('sc').style.color = 'rgb(82, 79, 79)'
    document.getElementById('pa').innerHTML = ''
    document.getElementById('pa').style.display = 'none'
    document.getElementById('s').innerHTML = ''
    document.getElementById('s').style.display = 'none'
    document.getElementById('b').innerHTML = ''
    document.getElementById('b').style.display = 'none'
    document.getElementById('pi').innerHTML = ''
    document.getElementById('pi').style.display = 'none'
    document.getElementById('status').style.color = 'red'
    document.getElementById('status').innerHTML =
      ' در حال پردازش اطلاعات برای تعیین زمان آماده سازی سفارش'

    setTimeout(() => {
      document.getElementById('status').style.color = 'green'
      document.getElementById(
        'status'
      ).innerHTML = ` سفارش شما تا ${Time} دقیقه دیگر آماده خواهد شد`
      pasta = 0
      pizza = 0
      burger = 0
      salad = 0
      Time = 0
    }, 1000)
  }
  fb = false
}
