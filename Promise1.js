function uploadFiles(){
    const p1 = new Promise((resolve, reject) => {
        if (document.getElementById('report').checked) {
            resolve("Report Submitted");
        } else {
            reject("Report Missing");
        }
    });

    const p2 = new Promise((resolve, reject) => {
        if (document.getElementById('presentation').checked) {
            resolve("Presentation Submitted");
        } else {
            reject("Presentation Missing");
        }
    });

    const p3 = new Promise((resolve, reject) => {
        if (document.getElementById('videoDemo').checked) {
            resolve("Video Submitted");
        } else {
            reject("Video Missing");
        }
    });

    Promise.all([p1, p2, p3])
        .then(() => {
            document.getElementById('upload').style.color = "green";
            document.getElementById('upload').textContent = "All Files Submitted Successfully!";
        })
        .catch(() => {
            document.getElementById('upload').style.color = "red";
            document.getElementById('upload').textContent = "Submission Failed – Select All Files!";
        });
}