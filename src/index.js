import "./weather.css"
import { weather } from "./weather.js"
let fahrenCel = document.createElement("button")
let weatherTemp = document.createElement("div")
let weatherWind = document.createElement("div")
let weatherFeel = document.createElement("div")
let weatherName = document.createElement("div")
let weatherDiv = document.createElement("legend")
weatherDiv.classList.add("weather")
let body =document.querySelector("body")
let div = document.createElement("div")
let form = document.createElement("form")
let errorDiv = document.createElement("div")
let title = document.createElement("div")
title.classList.add("title")
let input = document.createElement("input")
let enter = document.createElement("button")
enter.type = "button"
body.appendChild(div)
body.appendChild(form)
body.appendChild(title)
form.appendChild(input)
form.appendChild(enter)
body.appendChild(errorDiv)
body.appendChild(weatherDiv)
body.appendChild(fahrenCel)
function weatherAppend(){
   weatherDiv.appendChild(weatherName)
weatherDiv.appendChild(weatherTemp)
weatherDiv.appendChild(weatherWind)
weatherDiv.appendChild(weatherFeel)

}


enter.textContent= "Find"




title.textContent = "Weather Report"

enter.addEventListener("click", event => {
   
   (async function (){
      weatherName.textContent=""
      let response =  await fetch(`https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${input.value}?unitGroup=metric`)
 let weatherData = await response.json()
    console.log(weatherData)
    console.log(weatherData.address, weatherData.currentConditions)
    console.log(new Array(response.url))
    if(new Array(response.url).includes(`https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${input.value}?unitGroup=metric`))
      {
       weatherName.textContent= `${weatherData.address}, 
       Temp:${weatherData.currentConditions.temp} C, 
       Humidity:${weatherData.currentConditions.humidity}
        Time:${weatherData.currentConditions.datetime} `
    }



    fahrenCel.addEventListener("click", event => {
 (async function (){
   
    console.log(new Array(response.url))
    if(new Array(response.url).includes(`https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${input.value}?unitGroup=metric`))
      {
         response = await fetch(`https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${input.value}?unitGroup=us`)
         let weatherDatV2 =  await response.json()
      weatherData.currentConditions.temp =weatherDatV2.currentConditions.temp
      console.log(weatherDatV2.currentConditions.temp)
       weatherName.textContent= `${weatherData.address}, 
       Temp:${weatherData.currentConditions.temp} F, 
       Humidity:${weatherData.currentConditions.humidity}
        Time:${weatherData.currentConditions.datetime} `
        
    }
    else if(new Array(response.url).includes(`https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${input.value}?unitGroup=us`)){
          
      response = await fetch(`https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${input.value}?unitGroup=metric`)
         let weatherDatV2 =  await response.json()
      weatherData.currentConditions.temp =weatherDatV2.currentConditions.temp
       weatherName.textContent= `${weatherData.address}, 
       Temp:${weatherData.currentConditions.temp} C, 
       Humidity:${weatherData.currentConditions.humidity}
        Time:${weatherData.currentConditions.datetime} `
      console.log(weatherDatV2)
    }
      
    })()
})


    weatherAppend()
    return (weatherData.address, weatherData.currentConditions)

   })()
  
  
})


weather()



