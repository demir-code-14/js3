let i1 = document.querySelector('.i1')
let i2 = document.querySelector('.i2')
let i3 = document.querySelector('.i3')
let i4 = document.querySelector('.i4')
let i5 = document.querySelector('.i5')
let res = document.querySelector('.res')
let res2 = document.querySelector('.res2')
let res3 = document.querySelector('.res3')
let res4 = document.querySelector('.res4')
let res5 = document.querySelector('.res5')
let btn2 = document.querySelector('.btn2')
let btn = document.querySelector('.btn')

btn.addEventListener('click', () => {
let info = i1.value
let info2 = i2.value
let info3 = i3.value
let info4 = i4.value
let info5 = i5.value
localStorage.setItem('username', info)
localStorage.setItem('ok', info2)
localStorage.setItem('ok1', info3)
localStorage.setItem('ok2', info4)
localStorage.setItem('ok3', info5)
})

btn2.addEventListener('click', () => {
localStorage.removeItem('username')
localStorage.removeItem('ok')
localStorage.removeItem('ok1')
localStorage.removeItem('ok2')
localStorage.removeItem('ok3')
alert('malumot ochirildi')
res.innerHTML = ''
res2.innerHTML = ''
res3.innerHTML = ''
res4.innerHTML = ''
res5.innerHTML = ''
})


res.innerHTML = localStorage.getItem('username')
res2.innerHTML = localStorage.getItem('ok')
res3.innerHTML = localStorage.getItem('ok1')
res4.innerHTML = localStorage.getItem('ok2')
res5.innerHTML = localStorage.getItem('ok3')