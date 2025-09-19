let data
let Time = 0
let fb = true
let counter = 0
let cou
let sefarshat = [
  { food: 'pizza', number: 0 },
  { food: 'Pasta', number: 0 },
  { food: 'salad', number: 0 },
  { food: 'burger', number: 0 }
]
let products = []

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
  document.getElementById('bap').style.display = 'inline-block'
  document.getElementById('ban').style.display = 'inline-block'
  document.getElementById('pb').style.display = 'flex'
  if (food == 'pizza') {
    sefarshat[0].number++
    document.getElementById('pi').innerHTML = `${
      sefarshat[0].number
    } عدد پیتزا مارگاریتا &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ${
      sefarshat[0].number * parseInt(data[2].Cost)
    } تومان`
  } else if (food == 'burger') {
    sefarshat[3].number++
    document.getElementById('b').innerHTML = `${
      sefarshat[3].number
    } عدد برگر دوبل &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ${
      sefarshat[3].number * parseInt(data[1].Cost)
    } تومان`
  } else if (food == 'salad') {
    sefarshat[2].number++
    document.getElementById('s').innerHTML = `${
      sefarshat[2].number
    } عدد سالاد سزار &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ${
      sefarshat[2].number * parseInt(data[3].Cost)
    } تومان`
  } else if (food == 'pasta') {
    sefarshat[1].number++
    document.getElementById('pa').innerHTML = `${
      sefarshat[1].number
    } عدد پاستا آلفردو &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ${
      sefarshat[1].number * parseInt(data[0].Cost)
    } تومان`
  } else {
    products.forEach((item, index) => {
      if (food == item.MName) {
        sefarshat[index + 3].number++
        let pr = sefarshat[index + 3].number * item.Price
        let te = sefarshat[index + 3].number
        document.getElementById('ban').innerHTML = `${te} عدد ${item.Name}`
        document.getElementById('bap').innerHTML = `${pr} تومان`
        te = 0
      }
    })
  }
  if (fb == true) {
    document.getElementById('sc').innerHTML = `مجموع: ${
      (90 / 100) *
      (sefarshat[0].number * parseInt(data[2].Cost) +
        sefarshat[1].number * parseInt(data[0].Cost) +
        sefarshat[3].number * parseInt(data[1].Cost) +
        sefarshat[2].number * parseInt(data[3].Cost))
    } تومان`
  } else {
    document.getElementById('sc').innerHTML = `مجموع: ${
      sefarshat[0].number * parseInt(data[2].Cost) +
      sefarshat[1].number * parseInt(data[0].Cost) +
      sefarshat[3].number * parseInt(data[1].Cost) +
      sefarshat[2].number * parseInt(data[3].Cost)
    } تومان`
  }
  document.getElementById('sc').style.color = 'black'
  document.getElementById('sc').style.fontSize = '18px'
  console.log(sefarshat)
  console.log(sefarshat[0].number * parseInt(data[2].Cost));
  console.log(sefarshat[1].number * parseInt(data[0].Cost));
  console.log(sefarshat[2].number * parseInt(data[3].Cost));
  console.log(sefarshat[3].number * parseInt(data[1].Cost));
}

function submit () {
  if (
    sefarshat[1].number == 0 &&
    sefarshat[0].number == 0 &&
    sefarshat[2].number == 0 &&
    sefarshat[3].number == 0
  ) {
    document.getElementById('alert-d').style.display = 'flex'
    setTimeout(() => {
      document.getElementById('alert-d').style.display = 'none'
    }, 2000)
    return
  } else {
    Time =
      sefarshat[0].number * parseInt(data[2].time) +
      sefarshat[1].number * parseInt(data[0].time) +
      sefarshat[3].number * parseInt(data[1].time) +
      sefarshat[2].number * parseInt(data[3].time)
    document.getElementById('alert-p').style.display = 'flex'
    setTimeout(() => {
      document.getElementById('alert-p').style.display = 'none'
      document.getElementById('alert-s').style.display = 'flex'
      document.getElementById(
        'status'
      ).innerText = `سفارش شما تا ${Time} دقیقه آماده می شود`
    }, 2000)
    setTimeout(() => {
      document.getElementById('alert-s').style.display = 'none'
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
      document.getElementById('bap').style.display = 'none'
      document.getElementById('ban').style.display = 'none'
      document.getElementById('pb').style.display = 'none'
      document.getElementById('bap').innerHTML = ''
      document.getElementById('ban').innerHTML = ''
      document.getElementById('pb').innerHTML = ''
      sefarshat[0].number = 0
      sefarshat[1].number = 0
      sefarshat[2].number = 0
      sefarshat[3].number = 0
      Time = 0
    }, 4000)
  }
  fb = false
}

function ap () {
  event.preventDefault()
  let n = document.getElementById('na')
  let p = document.getElementById('p')
  let d = document.getElementById('d')
  let i = document.getElementById('i')
  let m = document.getElementById('m')
  if (
    n.value == '' ||
    p.value == '' ||
    d.value == '' ||
    i.value == '' ||
    m.value == '' ||
    p.value == NaN
  ) {
    document.getElementById('alert-w').style.display = 'flex'
    setTimeout(() => {
      document.getElementById('alert-w').style.display = 'none'
    }, 2000)
  } else {
    products.push({
      Name: n.value,
      Price: parseInt(p.value),
      Description: d.value,
      image: i.value,
      MName: m.value
    })
    sefarshat.push({ food: m.value, number: 0 })
    cou = counter + 0
    products.forEach((item, index) => {
      let div = document.createElement('div')
      if (cou == index) {
        div.innerHTML = `<div class="mah"><div class="g"><img src=${
          item.image
        } height="160px" width="160px" style="border-radius: 10px;"><h6 style="margin-bottom: 12px;" id="name0">${
          item.Name
        }</h6><h6 style="font-size: 12px; color: rgb(141, 140, 140); margin-bottom: 12px;" id="in0">${
          item.Description
        }</h6><h6 id="cost0">${item.Price + ' تومان'}</h6><button class="af"
                        style="font-size: 11px; padding-right: 10px; padding-left: 10px; padding-top: 5px; padding-bottom: 5px; border-radius: 10px; background-color: white; font-weight: bold;" onclick="setfoods('${
                          item.MName
                        }')">افزودن به سبد</button></div></div>`
        document.getElementById('main').append(div)
      }
      div = null
      // n = null
      // p = null
      // d = null
      // i = null
      // m = null
    })
    counter++
    document.getElementById('na').value = ''
    document.getElementById('p').value = ''
    document.getElementById('d').value = ''
    document.getElementById('i').value = ''
    document.getElementById('m').value = ''
  }
}
