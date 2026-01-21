// var a = "10"
// var b = 50
// var c = a+b 
// console.log(c)

// var a = Number (prompt("a"))
// var b = Number (prompt("b"))

// var action = prompt ("action")
// if (!isNaN(a) && !isNaN(b)) {
//  if (action === "+") {
//     console.log("result:", a+b)
//  }  else if (action === "*") {
//     console.log("result:", a*b)
//  }  else if (action === "-") {
//     console.log("result:", a-b) 
//  }  else if (action === "/") {
//     console.log("result:", a/b)
//  }  else {
//     console.error ("invalid action")
//  }
// } else {
//     console.error ("invalid number")
// }

// var z = NaN
// console.log(z)

// var a 
// console.log(a)

// var a = "10" 
// var b = 0
// var c = a==b
// console.log(c)

var a = Number (prompt("сумма"))
if (isNaN(a) || a < 0) {
    console.log("введите корректное число");
} else if (a <= 100) {
    console.log("cкидки нет итоговая стоимость:", a.toFixed(2))
} else if (a >=100 && a < 500) {
    console.log("cкидка 5%, сумма:", a-(a*0.05).toFixed(2))
} else if (a >= 500 && a < 1000) {
    console.log ("cкидка 10%, сумма:", a-(a*0.1).toFixed(2))
} else if (a > 1000) {
    console.log ("cкидка 15%, сумма:", a-(a*0.15).toFixed(2))
}


