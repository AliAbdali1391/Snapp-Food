// let data
// let Time = 0
// let fb = true
// let counter = 0
// let cou
// let sefarshat = [
//   { food: 'pizza', number: 0 },
//   { food: 'Pasta', number: 0 },
//   { food: 'salad', number: 0 },
//   { food: 'burger', number: 0 }
// ]
// let products = []

// function ensureElementsExist () {
//   const elements = [
//     { id: 'pa', defaultDisplay: 'none' },
//     { id: 'b', defaultDisplay: 'none' },
//     { id: 'pi', defaultDisplay: 'none' },
//     { id: 's', defaultDisplay: 'none' },
//     { id: 'bap', defaultDisplay: 'none' },
//     { id: 'ban', defaultDisplay: 'none' },
//     { id: 'pb', defaultDisplay: 'none' },
//     { id: 'sc', defaultDisplay: 'block' },
//     { id: 'alert-d', defaultDisplay: 'none' },
//     { id: 'alert-p', defaultDisplay: 'none' },
//     { id: 'alert-s', defaultDisplay: 'none' },
//     { id: 'alert-w', defaultDisplay: 'none' }
//   ]

//   elements.forEach(item => {
//     let element = document.getElementById(item.id)
//     if (!element) {
//       element = document.createElement('div')
//       element.id = item.id
//       element.style.display = item.defaultDisplay
//       document.body.appendChild(element)
//     }
//   })
// }

// function setElementDisplay (id, displayValue) {
//   const element = document.getElementById(id)
//   if (element) {
//     element.style.display = displayValue
//   } else {
//     console.warn(`Element with id '${id}' not found`)
//   }
// }

// function setElementHTML (id, html) {
//   const element = document.getElementById(id)
//   if (element) {
//     element.innerHTML = html
//   } else {
//     console.warn(`Element with id '${id}' not found`)
//   }
// }

// function getElementValue (id) {
//   const element = document.getElementById(id)
//   return element ? element.value : ''
// }

// async function fetchData () {
//   try {
//     let response = await fetch('main.json', {
//       method: 'get'
//     })
//     data = await response.json()

//     data.forEach((item, index) => {
//       setElementHTML(`name${index}`, item.Name)
//       setElementHTML(`in${index}`, item.Ingredients)
//       setElementHTML(`cost${index}`, item.Cost + ' تومان')
//     })
//   } catch (error) {
//     console.log(error)
//   } finally {
//     console.log('fetch data is over')
//   }
// }

// function setfoods (food) {
//   setElementDisplay('pa', 'block')
//   setElementDisplay('b', 'block')
//   setElementDisplay('pi', 'block')
//   setElementDisplay('s', 'block')
//   setElementDisplay('bap', 'inline-block')
//   setElementDisplay('ban', 'inline-block')
//   setElementDisplay('pb', 'flex')

//   if (food == 'pizza') {
//     sefarshat[0].number++
//     setElementHTML(
//       'pi',
//       `${
//         sefarshat[0].number
//       } عدد پیتزا مارگاریتا &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ${
//         sefarshat[0].number * parseInt(data[2].Cost)
//       } تومان`
//     )
//   } else if (food == 'burger') {
//     sefarshat[3].number++
//     setElementHTML(
//       'b',
//       `${
//         sefarshat[3].number
//       } عدد برگر دوبل &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ${
//         sefarshat[3].number * parseInt(data[1].Cost)
//       } تومان`
//     )
//   } else if (food == 'salad') {
//     sefarshat[2].number++
//     setElementHTML(
//       's',
//       `${
//         sefarshat[2].number
//       } عدد سالاد سزار &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ${
//         sefarshat[2].number * parseInt(data[3].Cost)
//       } تومان`
//     )
//   } else if (food == 'pasta') {
//     sefarshat[1].number++
//     setElementHTML(
//       'pa',
//       `${
//         sefarshat[1].number
//       } عدد پاستا آلفردو &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ${
//         sefarshat[1].number * parseInt(data[0].Cost)
//       } تومان`
//     )
//   } else {
//     let found = false
//     products.forEach(item => {
//       if (food == item.MName) {
//         let sefarshatIndex = -1
//         for (let i = 4; i < sefarshat.length; i++) {
//           if (sefarshat[i].food === item.MName) {
//             sefarshatIndex = i
//             break
//           }
//         }

//         if (sefarshatIndex === -1) {
//           sefarshat.push({ food: item.MName, number: 1 })
//           sefarshatIndex = sefarshat.length - 1
//         } else {
//           sefarshat[sefarshatIndex].number++
//         }

//         let pr = sefarshat[sefarshatIndex].number * item.Price
//         let te = sefarshat[sefarshatIndex].number

//         setElementHTML('ban', `${te} عدد ${item.Name}`)
//         setElementHTML('bap', `${pr} تومان`)
//         found = true
//       }
//     })

//     if (!found) {
//       console.error('محصول یافت نشد:', food)
//     }
//   }

//   let total = 0

//   total += sefarshat[0].number * parseInt(data[2].Cost)
//   total += sefarshat[1].number * parseInt(data[0].Cost)
//   total += sefarshat[2].number * parseInt(data[3].Cost)
//   total += sefarshat[3].number * parseInt(data[1].Cost)
//   for (let i = 4; i < sefarshat.length; i++) {
//     const product = sefarshat[i]
//     const productInfo = products.find(p => p.MName === product.food)
//     if (productInfo) {
//       total += product.number * productInfo.Price
//     }
//   }

//   if (fb) {
//     total = total * 0.9
//   }

//   const scElement = document.getElementById('sc')
//   if (scElement) {
//     scElement.innerHTML = `مجموع: ${total} تومان`
//     scElement.style.color = 'black'
//     scElement.style.fontSize = '18px'
//   }
// }

// function submit () {
//   let hasItems = false

//   for (let i = 0; i < 4; i++) {
//     if (sefarshat[i].number > 0) {
//       hasItems = true
//       break
//     }
//   }

//   if (!hasItems) {
//     for (let i = 4; i < sefarshat.length; i++) {
//       if (sefarshat[i].number > 0) {
//         hasItems = true
//         break
//       }
//     }
//   }

//   if (!hasItems) {
//     setElementDisplay('alert-d', 'flex')
//     setTimeout(() => {
//       setElementDisplay('alert-d', 'none')
//     }, 2000)
//     return
//   } else {
//     Time = 0
//     Time += sefarshat[0].number * parseInt(data[2].time)
//     Time += sefarshat[1].number * parseInt(data[0].time)
//     Time += sefarshat[3].number * parseInt(data[1].time)
//     Time += sefarshat[2].number * parseInt(data[3].time)

//     for (let i = 4; i < sefarshat.length; i++) {
//       Time += sefarshat[i].number * 10
//     }

//     setElementDisplay('alert-p', 'flex')
//     setTimeout(() => {
//       setElementDisplay('alert-p', 'none')
//       setElementDisplay('alert-s', 'flex')
//       setElementHTML('status', `سفارش شما تا ${Time} دقیقه آماده می شود`)
//     }, 2000)
//     setTimeout(() => {
//       setElementDisplay('alert-s', 'none')
//       setElementHTML('sc', 'سبد شما خالی است')

//       const scElement = document.getElementById('sc')
//       if (scElement) {
//         scElement.style.fontSize = '14px'
//         scElement.style.color = 'rgb(82, 79, 79)'
//       }

//       setElementHTML('pa', '')
//       setElementDisplay('pa', 'none')
//       setElementHTML('s', '')
//       setElementDisplay('s', 'none')
//       setElementHTML('b', '')
//       setElementDisplay('b', 'none')
//       setElementHTML('pi', '')
//       setElementDisplay('pi', 'none')
//       setElementDisplay('bap', 'none')
//       setElementDisplay('ban', 'none')
//       setElementDisplay('pb', 'none')
//       setElementHTML('bap', '')
//       setElementHTML('ban', '')
//       setElementHTML('pb', '')

//       for (let i = 0; i < sefarshat.length; i++) {
//         sefarshat[i].number = 0
//       }

//       Time = 0
//     }, 4000)
//   }
//   fb = false
// }

// function ap (event) {
//   if (event) event.preventDefault()

//   let n = getElementValue('na')
//   let p = getElementValue('p')
//   let d = getElementValue('d')
//   let i = getElementValue('i')
//   let m = getElementValue('m')

//   if (n == '' || p == '' || d == '' || i == '' || m == '' || isNaN(p)) {
//     setElementDisplay('alert-w', 'flex')
//     setTimeout(() => {
//       setElementDisplay('alert-w', 'none')
//     }, 2000)
//   } else {
//     products.push({
//       Name: n,
//       Price: parseInt(p),
//       Description: d,
//       image: i,
//       MName: m
//     })

//     sefarshat.push({ food: m, number: 0 })

//     cou = counter
//     let div = document.createElement('div')
//     div.innerHTML = `<div class="mah"><div class="g"><img src="${i}" height="160px" width="160px" style="border-radius: 10px;"><h6 style="margin-bottom: 12px;" id="name0">${n}</h6><h6 style="font-size: 12px; color: rgb(141, 140, 140); margin-bottom: 12px;" id="in0">${d}</h6><h6 id="cost0">${parseInt(
//       p
//     )} تومان</h6><button class="af" style="font-size: 11px; padding-right: 10px; padding-left: 10px; padding-top: 5px; padding-bottom: 5px; border-radius: 10px; background-color: white; font-weight: bold;" onclick="setfoods('${m}')">افزودن به سبد</button></div></div>`

//     const mainElement = document.getElementById('main')
//     if (mainElement) {
//       mainElement.appendChild(div)
//     }

//     counter++

//     const naElement = document.getElementById('na')
//     const pElement = document.getElementById('p')
//     const dElement = document.getElementById('d')
//     const iElement = document.getElementById('i')
//     const mElement = document.getElementById('m')

//     if (naElement) naElement.value = ''
//     if (pElement) pElement.value = ''
//     if (dElement) dElement.value = ''
//     if (iElement) iElement.value = ''
//     if (mElement) mElement.value = ''
//   }
// }

// document.addEventListener('DOMContentLoaded', function () {
//   ensureElementsExist()

//   fetchData()

//   const submitBtn = document.getElementById('submit-btn')
//   if (submitBtn) {
//     submitBtn.addEventListener('click', submit)
//   }

//   const productForm = document.getElementById('product-form')
//   if (productForm) {
//     productForm.addEventListener('submit', ap)
//   }
// })

// window.setfoods = setfoods
// window.submit = submit
// window.ap = ap
const toastTrigger = document.getElementById('liveToastBtn')
const toastLiveExample = document.getElementById('liveToast')

if (toastTrigger) {
  const toastBootstrap = bootstrap.Toast.getOrCreateInstance(toastLiveExample)
  toastTrigger.addEventListener('click', () => {
    if (fb) {
      toastBootstrap.show()
    }else {
      alert("ََشما اولین خریدتان را کرده اید !")
    }
  })
}
let total = 0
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

function ensureElementsExist () {
  const elements = [
    { id: 'pa', defaultDisplay: 'none' },
    { id: 'b', defaultDisplay: 'none' },
    { id: 'pi', defaultDisplay: 'none' },
    { id: 's', defaultDisplay: 'none' },
    { id: 'bap', defaultDisplay: 'none' },
    { id: 'ban', defaultDisplay: 'none' },
    { id: 'pb', defaultDisplay: 'none' },
    { id: 'sc', defaultDisplay: 'block' },
    { id: 'alert-d', defaultDisplay: 'none' },
    { id: 'alert-p', defaultDisplay: 'none' },
    { id: 'alert-s', defaultDisplay: 'none' },
    { id: 'alert-w', defaultDisplay: 'none' }
  ]

  elements.forEach(item => {
    let element = document.getElementById(item.id)
    if (!element) {
      element = document.createElement('div')
      element.id = item.id
      element.style.display = item.defaultDisplay
      document.body.appendChild(element)
    }
  })
}

function setElementDisplay (id, displayValue) {
  const element = document.getElementById(id)
  if (element) {
    element.style.display = displayValue
  } else {
    console.warn(`Element with id '${id}' not found`)
  }
}

function setElementHTML (id, html) {
  const element = document.getElementById(id)
  if (element) {
    element.innerHTML = html
  } else {
    console.warn(`Element with id '${id}' not found`)
  }
}

function getElementValue (id) {
  const element = document.getElementById(id)
  return element ? element.value : ''
}

async function fetchData () {
  try {
    let response = await fetch('main.json', {
      method: 'get'
    })
    data = await response.json()

    data.forEach((item, index) => {
      setElementHTML(`name${index}`, item.Name)
      setElementHTML(`in${index}`, item.Ingredients)
      setElementHTML(`cost${index}`, item.Cost + ' تومان')
    })
  } catch (error) {
    console.log(error)
  } finally {
    console.log('fetch data is over')
  }
}

function setfoods (food) {
  setElementDisplay('pa', 'block')
  setElementDisplay('b', 'block')
  setElementDisplay('pi', 'block')
  setElementDisplay('s', 'block')
  setElementDisplay('bap', 'inline-block')
  setElementDisplay('ban', 'inline-block')
  setElementDisplay('pb', 'flex')

  if (food == 'pizza') {
    sefarshat[0].number++
    setElementHTML(
      'pi',
      `${
        sefarshat[0].number
      } عدد پیتزا مارگاریتا &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ${
        sefarshat[0].number * parseInt(data[2].Cost)
      } تومان`
    )
  } else if (food == 'burger') {
    sefarshat[3].number++
    setElementHTML(
      'b',
      `${
        sefarshat[3].number
      } عدد برگر دوبل &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ${
        sefarshat[3].number * parseInt(data[1].Cost)
      } تومان`
    )
  } else if (food == 'salad') {
    sefarshat[2].number++
    setElementHTML(
      's',
      `${
        sefarshat[2].number
      } عدد سالاد سزار &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ${
        sefarshat[2].number * parseInt(data[3].Cost)
      } تومان`
    )
  } else if (food == 'pasta') {
    sefarshat[1].number++
    setElementHTML(
      'pa',
      `${
        sefarshat[1].number
      } عدد پاستا آلفردو &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ${
        sefarshat[1].number * parseInt(data[0].Cost)
      } تومان`
    )
  } else {
    let found = false
    products.forEach(item => {
      if (food == item.MName) {
        let sefarshatIndex = -1
        for (let i = 4; i < sefarshat.length; i++) {
          if (sefarshat[i].food === item.MName) {
            sefarshatIndex = i
            break
          }
        }

        if (sefarshatIndex === -1) {
          sefarshat.push({ food: item.MName, number: 1 })
          sefarshatIndex = sefarshat.length - 1
        } else {
          sefarshat[sefarshatIndex].number++
        }

        // let pr = sefarshat[sefarshatIndex].number * item.Price;
        // let te = sefarshat[sefarshatIndex].number;

        let customProductsHTML = ''
        for (let i = 4; i < sefarshat.length; i++) {
          const customProduct = sefarshat[i]
          const productInfo = products.find(p => p.MName === customProduct.food)
          if (productInfo && customProduct.number > 0) {
            customProductsHTML += `${customProduct.number} عدد ${
              productInfo.Name
            } &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ${
              customProduct.number * productInfo.Price
            } تومان<br>`
          }
        }

        setElementHTML('ban', customProductsHTML)
        // setElementHTML('bap', `${pr} تومان`);
        found = true
      }
    })

    if (!found) {
      console.error('محصول یافت نشد:', food)
    }
  }

  total = 0

  total += sefarshat[0].number * parseInt(data[2].Cost)
  total += sefarshat[1].number * parseInt(data[0].Cost)
  total += sefarshat[2].number * parseInt(data[3].Cost)
  total += sefarshat[3].number * parseInt(data[1].Cost)
  for (let i = 4; i < sefarshat.length; i++) {
    const product = sefarshat[i]
    const productInfo = products.find(p => p.MName === product.food)
    if (productInfo) {
      total += product.number * productInfo.Price
    }
  }

  // if (fb) {
  //   total = total * 0.9
  // }

  const scElement = document.getElementById('sc')
  if (scElement) {
    scElement.innerHTML = `مجموع: ${total} تومان`
    scElement.style.color = 'black'
    scElement.style.fontSize = '18px'
  }
}

function submit () {
  let hasItems = false

  for (let i = 0; i < 4; i++) {
    if (sefarshat[i].number > 0) {
      hasItems = true
      break
    }
  }

  if (!hasItems) {
    for (let i = 4; i < sefarshat.length; i++) {
      if (sefarshat[i].number > 0) {
        hasItems = true
        break
      }
    }
  }

  if (!hasItems) {
    setElementDisplay('alert-d', 'flex')
    setTimeout(() => {
      setElementDisplay('alert-d', 'none')
    }, 2000)
    return
  } else {
    Time = 0
    Time += sefarshat[0].number * parseInt(data[2].time)
    Time += sefarshat[1].number * parseInt(data[0].time)
    Time += sefarshat[3].number * parseInt(data[1].time)
    Time += sefarshat[2].number * parseInt(data[3].time)

    for (let i = 4; i < sefarshat.length; i++) {
      Time += sefarshat[i].number * 10
    }

    if (fb == true) {
      let tc = prompt('کد تخفیف را وارد کنید')
      if (tc == 'Food10darsad') {
        total = total * 0.9
        confirm(`قیمت آخر خریدات شما ${total}`)
        fb = false
      }else {
        alert("کد تخفیف اشتباه است !")
        fb = false
      }
    }

    setElementDisplay('alert-p', 'flex')
    setTimeout(() => {
      setElementDisplay('alert-p', 'none')
      setElementDisplay('alert-s', 'flex')
      setElementHTML('status', `سفارش شما تا ${Time} دقیقه آماده می شود`)
    }, 2000)
    setTimeout(() => {
      setElementDisplay('alert-s', 'none')
      setElementHTML('sc', 'سبد شما خالی است')

      const scElement = document.getElementById('sc')
      if (scElement) {
        scElement.style.fontSize = '14px'
        scElement.style.color = 'rgb(82, 79, 79)'
      }

      setElementHTML('pa', '')
      setElementDisplay('pa', 'none')
      setElementHTML('s', '')
      setElementDisplay('s', 'none')
      setElementHTML('b', '')
      setElementDisplay('b', 'none')
      setElementHTML('pi', '')
      setElementDisplay('pi', 'none')
      setElementDisplay('bap', 'none')
      setElementDisplay('ban', 'none')
      setElementDisplay('pb', 'none')
      setElementHTML('bap', '')
      setElementHTML('ban', '')
      setElementHTML('pb', '')

      for (let i = 0; i < sefarshat.length; i++) {
        sefarshat[i].number = 0
      }

      Time = 0
    }, 4000)
  }
}

function ap (event) {
  if (event) event.preventDefault()

  let n = getElementValue('na')
  let p = getElementValue('p')
  let d = getElementValue('d')
  let i = getElementValue('i')
  let m = getElementValue('m')

  if (n == '' || p == '' || d == '' || i == '' || m == '' || isNaN(p)) {
    setElementDisplay('alert-w', 'flex')
    setTimeout(() => {
      setElementDisplay('alert-w', 'none')
    }, 2000)
  } else {
    products.push({
      Name: n,
      Price: parseInt(p),
      Description: d,
      image: i,
      MName: m
    })

    sefarshat.push({ food: m, number: 0 })

    cou = counter
    let div = document.createElement('div')
    div.innerHTML = `<div class="mah"><div class="g"><img src="${i}" height="160px" width="160px" style="border-radius: 10px;"><h6 style="margin-bottom: 12px;" id="name0">${n}</h6><h6 style="font-size: 12px; color: rgb(141, 140, 140); margin-bottom: 12px;" id="in0">${d}</h6><h6 id="cost0">${parseInt(
      p
    )} تومان</h6><button class="af" style="font-size: 11px; padding-right: 10px; padding-left: 10px; padding-top: 5px; padding-bottom: 5px; border-radius: 10px; background-color: white; font-weight: bold;" onclick="setfoods('${m}')">افزودن به سبد</button></div></div>`

    const mainElement = document.getElementById('main')
    if (mainElement) {
      mainElement.appendChild(div)
    }

    counter++

    const naElement = document.getElementById('na')
    const pElement = document.getElementById('p')
    const dElement = document.getElementById('d')
    const iElement = document.getElementById('i')
    const mElement = document.getElementById('m')

    if (naElement) naElement.value = ''
    if (pElement) pElement.value = ''
    if (dElement) dElement.value = ''
    if (iElement) iElement.value = ''
    if (mElement) mElement.value = ''
  }
}

document.addEventListener('DOMContentLoaded', function () {
  ensureElementsExist()

  fetchData()

  const submitBtn = document.getElementById('submit-btn')
  if (submitBtn) {
    submitBtn.addEventListener('click', submit)
  }

  const productForm = document.getElementById('product-form')
  if (productForm) {
    productForm.addEventListener('submit', ap)
  }

  const addButtons = document.querySelectorAll('.af')
  addButtons.forEach(button => {
    button.addEventListener('click', function () {
      const food = this.getAttribute('data-food')
      if (food) {
        setfoods(food)
      }
    })
  })
})

window.setfoods = setfoods
window.submit = submit
window.ap = ap
