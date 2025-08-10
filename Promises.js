let myPromise = new Promise((resolve, reject) => {
    let success = true;

    setTimeout(() => {
        if (success) {
            resolve("Data fetched successfully!");
        } else {
            reject("Error fetching data");
        }
    }, 2000);
});

myPromise
    .then((message) => {
        console.log("✅ Success:", message);
    })
    .catch((error) => {
        console.log("❌ Error:", error);
    })
    .finally(() => {
        console.log("🔔 Operation complete");
    });