function requestCab(){
    const driver1 = new Promise((resolve,reject)=>{
        setTimeout(()=>{
            Math.random() > 0.5 ? resolve("Driver 1 Accepted") : reject("Driver1 Rejected");
        },100);
    });

    const driver2 = new Promise((resolve,reject)=>{
        setTimeout(()=>{
            Math.random() > 0.5 ? resolve("Driver 2 Accepted") : reject("Driver2 Rejected");
        },120);
    });

    const driver3 = new Promise((resolve,reject)=>{
        setTimeout(()=>{
            Math.random() > 0.5 ? resolve("Driver 3 Accepted") : reject("Driver3 Rejected");
        },140);
    });

    Promise.any([driver1,driver2,driver3])
    .then((result)=>{
        document.getElementById('result').style.color = "green";
        document.getElementById('result').textContent = "Cab Assigned : "+result;
    })
    .catch(()=>{
        document.getElementById('result').style.color = "red";
        document.getElementById('result').textContent = "No drivers accepted the request";
    })
}
