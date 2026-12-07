
window.onload = async function () {
    let imagesnames = [
        "images/1.jpg", "images/2.jpg", "images/3.jpg", "images/4.jpg", "images/5.jpg", "images/6.jpg", "images/7.jpg"
    ];

    loadimages();
    async function loadimages() {
        //map: go through the names array and for each path run the loadimage function and give back a promise
        let promisearray = imagesnames.map(function (imagePath) {
            return loadimage(imagePath);

        })
        console.log(promisearray);
        //run all the promises
        let images = await Promise.all(promisearray);

        // from here on the images have been loaded
        console.log(images);
        // this line will have to be changed so that after the images are loaded it automatically switches to the website itself
        document.querySelector("#loading").innerHTML = "DONE";

    }




    //let firstimage = await loadimage(imagesnames[0])
    //console.log(firstimage)

    // to load a single image resource

    function loadimage(path) {

        return new Promise((resolve, reject) => {
            const img = new Image();
            img.src = path

            img.onload = function () {
                resolve(img);
            }

            img.onerror = function () {
                reject();
            }
        })

    }
}

