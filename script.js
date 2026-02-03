const inputEle=document.querySelector("#inp");
const search=document.querySelector("#button");
const l=document.querySelector(".location")
search.addEventListener("click",function(){
  const location=inputEle.value.trim();
  console.log(location);
  const data=fn(location);
  fn(location).then((jsonData)=> {
     updateDom(jsonData);
  })
 inputEle.value="";

});


async function fn(location) {
        console.log("Inside function");
        const url=`https://api.weatherapi.com/v1/current.json?key=c7236d36debb4636a18170654262201&q=${location}&aqi=no`
        const response = await fetch(url);
        console.log(response);
        const jsonData = await response.json();
        console.log("Bottom of fn")
        console.log(jsonData);
        return jsonData;

      }


      fn();


 function updateDom(data){

  const temperature=data.current.temp_c;
  const locations=data.location.name;
  const timedata=data.location.localtime;
  const [date,time]=timedata.split(" ");
  const iconUrl=data.current.condition.icon;


  const tempEle=document.querySelector(".temperature")
  const locEle=document.querySelector(".location");
  const iconEle=document.querySelector(".icon");

  tempEle.textContent=temperature;
  locEle.textContent=locations;
  iconUrl.src=iconUrl;

  



  
  
 }