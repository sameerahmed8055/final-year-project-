// Save as iot_upload.js and run: node iot_upload.js
import fetch from "node-fetch";
const API_KEY = "hsd"; // ThingSpeak write API key
async function send() {
  const data = {
    field1: (30 + Math.random()*3).toFixed(2),
    field2: (36 + Math.random()*3).toFixed(2),
    field3: (46 + Math.random()*3).toFixed(2),
    field4: (57 + Math.random()*4).toFixed(2),
    field5: (62 + Math.random()*4).toFixed(2),
    field6: (34 + Math.random()*2).toFixed(2),
    field7: (55 + Math.random()*10).toFixed(2)
  };
  const url = "https://api.thingspeak.com/update?api_key=" + API_KEY +
    "&" + new URLSearchParams(data).toString();
  const res = await fetch(url); console.log(await res.text());
}
setInterval(send, 5*60*1000);
send();
