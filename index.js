//document.getElementById("count-el").innerText = 10
//let firstBatch = 5
//let secondBatch = 4
//count = firstBatch + secondBatch
//console.log(count)

//let myAge = 35
//let humanDogRatio = 7

//let myDogAge = myAge * humanDogRatio
//console.log(myDogAge)

//let bonusPoints = 50
//console.log(bonusPoints)

//bonusPoints = bonusPoints + 50
//console.log(bonusPoints)

//bonusPoints = bonusPoints - 75
//console.log(bonusPoints)

//bonusPoints = bonusPoints + 45
//console.log(bonusPoints)

//function increment() {
 //   console.log("The button was clicked")
//}

//function number() {
   // console.log(40)
//}

//number()


//let lap1 = 20
//let lap2 = 25
//let lap3 = 21

//function totalTime() {
    //console.log(lap1 + lap2 + lap3)
//}
//totalTime()

//let lapsCompleted = 0

//function totalLapsDone() {
    //lapsCompleted = lapsCompleted + 1
//}

//totalLapsDone()
//totalLapsDone()
//totalLapsDone()

//console.log(lapsCompleted)


//let username = "Ujwal"
//let message = "You have three new notifications!"

//let messageToUser = "Hello " + username + ". " + message
//console.log(messageToUser)


//let myName = "Ujwal"
//let greeting = "Hi, I am "
//let myGreeting = greeting + myName + "."

//console.log(myGreeting)


let countEl = document.getElementById("count-el")
let count = 0

function increment() {
    count += 1
    countEl.innerText = count
}

function save() {
    let saveEl = document.getElementById("save-el")
    let memoryEl = count + " - "
    saveEl.textContent += memoryEl
    count = 0
    countEl.textContent = 0
}
save()


let welcomeEl = document.getElementById("welcome-el")
let username = "Ujwal"
let greeting = "Welcome back "

welcomeEl.innerText = greeting + username + "!"
welcomeEl.innerText = welcomeEl.innerText + "🥳"
welcomeEl.innerText += "🥂✅"


















