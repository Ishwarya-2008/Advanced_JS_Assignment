function startBackup(){

    const photoBackup = new Promise((resolve,reject)=>{
        setTimeout(()=>{
            Math.random() > 0.5 ? resolve("Photos Backup Completed") : reject("Photos Backup Failed");
        },500);
    });

    const contactBackup = new Promise((resolve,reject)=>{
        setTimeout(()=>{
            Math.random() > 0.5 ? resolve("Contacts Backup Completed") : reject("Contacts Backup Failed");
        },600);
    });

    const messagesBackup = new Promise((resolve,reject)=>{
        setTimeout(()=>{
            Math.random() > 0.5 ? resolve("Messages Backup Completed") : reject("Messages Backup Failed");
        },700);
    });

    const notesBackup = new Promise((resolve,reject)=>{
        setTimeout(()=>{
            Math.random() > 0.5 ? resolve("Notes Backup Completed") : reject("Notes Backup Failed");
        },800);
    });

    Promise.allSettled([photoBackup,contactBackup,messagesBackup,notesBackup])
    .then(results=>{
        let output ="";
        const names = ["Photos","Contacts","Messages","Notes"];

        results.forEach((item,index)=>{
           const statusText = item.status === "fulfilled" ? "Completed" : "Not Completed";
           output += `${names[index]} : ${statusText}<br><br>`;
        });
        document.getElementById("result").innerHTML = output;
    });
}
