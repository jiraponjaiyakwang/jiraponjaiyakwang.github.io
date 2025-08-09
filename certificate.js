//get the element of this object

// ** fuction like this need to be called in last section the html file
const imgFile = document.getElementsByTagName('img');
for (let i = 0; i < imgFile.length; i++) {
    imgFile[i].onclick = function(){
        fullImg(imgFile[i].src);
    }
}
console.log(imgFile.length);

function fullImg(imgPath){
    // Create a blur overlay
    let blurOverlay = document.createElement('div');
    blurOverlay.style.position = 'fixed';
    blurOverlay.style.top = '0';
    blurOverlay.style.left = '0';
    blurOverlay.style.width = '100%';
    blurOverlay.style.height = '100%';
    blurOverlay.style.backgroundColor = 'rgba(0, 0, 0, 0.5)';
    blurOverlay.style.backdropFilter = 'blur(10px)';
    blurOverlay.style.zIndex = '999';

    // Create the full screen image element
    let fullImg = document.createElement('img');
    fullImg.src = imgPath;
    fullImg.style.padding = '20px';
    fullImg.style.height = '100vh';
    
    fullImg.style.position = 'fixed';
    fullImg.style.top = '0';
    fullImg.style.left = '50%';
    //set layer of the fullImg
    fullImg.style.zIndex = '1000';
    fullImg.style.transform = 'translateX(-50%)';



    //append the fullImg to the body tag
    document.body.appendChild(blurOverlay);
    document.body.appendChild(fullImg);
    fullImg.onclick = function(){
        //remove the fullImg
        fullImg.style.display = 'none';
        //another way to remove
        document.body.removeChild(blurOverlay);
    }
}