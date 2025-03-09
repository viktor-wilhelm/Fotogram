function renderShowImage(i, myImgs) {
    return `
      <div id="dialog" class="dialog" onclick="event.stopPropagation();">
        <div class="close-dialog-wrapper">
          <img src="./icons/close.png" class="close-dialog" onclick="closeDialog()"></img>
        </div>
        <h3 class="dialog-headline">${myImgs[i].title}</h3>
        
        <div class="open-img-box">
          <img src="${myImgs[i].src}" id="image" class="show-img" alt="ShowImage">
        </div>
    
        <div class="wrapper-arrows">
          <img src="./icons/arrowLeft.svg" class="arrow-next-img" onclick="backImage(${i})"></img>
          <span class="dialog-image-length">${i + 1} / ${myImgs.length}</span>
          <img src="./icons/arrowRight.svg"  class="arrow-next-img" onclick="forwardImage(${i})"></img>
        </div>  
    
      </div>   
    `;
}