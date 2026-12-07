
window.onload = async function () {
    // the images, videos, and audio are not the final ones, they are just placeholders to test, they need to be changed or called comewhere else
    let imagesnames = [
        //"images/1.jpg", "images/2.jpg", "images/3.jpg", "images/4.jpg", "images/5.jpg", "images/6.jpg", "images/7.jpg"
    ];

    let videosnames = [
        //"videos/1.mp4", "videos/2.mp4", "videos/3.mp4", "videos/4.mp4", "videos/5.mp4", "videos/6.mp4"
    ];

    let audiosnames = [
        //"audios/1.mp3"
    ];


    loadresources();

    // loads all resources at once
    async function loadresources() {
        //map: go through the names array and for each path run the loadimage function and give back a promise
        let imagepromisearray = imagesnames.map(function (imagePath) {
            return loadimage(imagePath);

        })

        let videopromisearray = videosnames.map(function (videoPath) {
            return loadvideo(videoPath);
        })

        let audiopromisearray = audiosnames.map(function (audioPath) {
            return loadaudio(audioPath);
        })


        //run all the promises
        await Promise.all(imagepromisearray); // HTMLImageElement[]
        await Promise.all(videopromisearray); // HTMLVideoElement[]
        await Promise.all(audiopromisearray); // HTMLAudioElement[]

        // from here on the resources have been loaded

        // this line will have to be changed so that after the images are loaded it automatically switches to the website itself
        document.querySelector("#loading").innerHTML = "DONE";

    }


    // to load a single image resource
    function loadimage(path) {

        return new Promise((resolve, reject) => {
            const img = new Image();
            img.src = path;

            img.onload = function () {
                resolve(img);
            }

            img.onerror = function () {
                reject();
            }
        })

    }

    // to load a single video resource
    // you may need to change some properties of vid
    function loadvideo(path) {

        return new Promise((resolve, reject) => {

            const vid = document.createElement('video')
            vid.src = path;

            vid.onloadeddata = function () {
                resolve(vid);
            }

            vid.onerror = function () {
                reject();
            }
        })
    }

    // to load a single audio resource
    function loadaudio(path) {

        return new Promise((resolve, reject) => {
            const aud = new Audio();
            aud.src = path;

            aud.onloadeddata = function () {
                resolve(aud);
            }

            aud.onerror = function () {
                reject();
            }
        })
    }
}

