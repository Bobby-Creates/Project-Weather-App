export {weather}


async function weather(){
 try{let response =  await fetch("https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/Texas,US?unitGroup=metric")
 let weatherData = await response.json()
 Promise.all([response,weatherData]).then(()=> {
    console.log(weatherData)
    console.log(response)
   
 })}
 finally{
   console.log("sleep")
 }
 
}