//async is used to covert asynchronous function to synchronous
async function apicall(){
    //get request
    //server url is needed
    let result=await fetch("https://meowfacts.herokuapp.com/?count=3")
    let finalresult = await result.json()   //object --> json
    let ultimate=finalresult.data[0]
    document.getElementById("final fact").innerText=ultimate
}