let sec = document.getElementById("second")
let hour = document.getElementById("hour")
let min = document.getElementById("minute")


let day = document.getElementById("day")
let month = document.getElementById("month")
let year = document.getElementById("year")
let date = document.getElementById("date")

let ho = document.getElementById("ho")
let mi = document.getElementById("mi")
let se = document.getElementById("se")


function update(){
    let now = new Date()
    let h = now.getHours()
    let m = now.getMinutes()
    let s = now.getSeconds()
    let day_ = now.getDay();
    let date_ = now.getDate();
    let year_ = now.getFullYear();
    let month_ = now.getMonth();

    let angh = 30*h+(1/2)*m;
    let angm = 6*m+(1/10)*s;
    let angs = 6*s;
    hour.style.transform = `rotate(${angh}deg)`
    min.style.transform = `rotate(${angm}deg)`
    sec.style.transform = `rotate(${angs}deg)`

    switch(day_){
        case 0:
            day.innerText = "Sunday"
            break
        case 1:
            day.innerText = "Monday"
            break
        case 2:
            day.innerText = "Tuesday"
            break
        case 3:
            day.innerText = "Wednesday"
            break
        case 4:
            day.innerText = "Thursday"
            break
        case 5:
            day.innerText = "Friday"
            break
        case 6:
            day.innerText = "Saturday"
            break
    }
    switch(month_){
        case 0:
            month.innerText = "January"
            break
        case 1:
            month.innerText = "February"
            break
        case 2:
            month.innerText = "March"
            break
        case 3:
            month.innerText = "April"
            break
        case 4:
            month.innerText = "May"
            break
        case 5:
            month.innerText = "June"
            break
        case 6:
            month.innerText = "July"
            break
        case 7:
            month.innerText = "August"
            break
        case 8:
            month.innerText = "September"
            break
        case 9:
            month.innerText = "October"
            break
        case 10:
            month.innerText = "November"
            break
        case 11:
            month.innerText = "December"
            break
    }
    date.innerText = date_
    year.innerText = year_
    let ap = document.getElementById("ap")
    if(h>12){
        h=h-12
        ap.innerText = "P.M"
    }else{
        ap.innerText= "A.M"
    }
    if(m<10){
        mi.innerText= "0"+m
    }else{
        mi.innerText= m
    }
    if(s<10){
        se.innerText= "0"+s
    }else{
        se.innerText= s
    }
    if(h<10){
        ho.innerText= "0"+h
    }else{
        ho.innerText= h
    }
}
update()
setInterval(update,1000)

const numbersContainer = document.querySelector(".numbers");

for (let i = 1; i <= 12; i++) {
    const num = document.createElement("div");
    num.className = "number";
    num.innerText = i;

    const angle = i * 30;
    num.style.transform =
  `translate(-50%, -50%) rotate(${angle}deg) translateY(-130px) rotate(-${angle}deg)`;

    numbersContainer.appendChild(num);
}

