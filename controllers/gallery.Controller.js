'use strict';

let gSelectedImg

function renderGallery() {
    let strHTMLs = gImgs.map(img => `
        <article class="meme-img">
            <img src="${img.url}" data-id="${img.id}" alt="${img.keywords.join(' ')}" onclick="onImgSelect(this)">
        </article>  
    `)
    document.querySelector('.meme-grid-container').innerHTML = strHTMLs.join('')
}

function onImgSelect(elImg) {
    const meme = getMeme()
    const imgId = +elImg.dataset.id
    setImg(imgId)

    const img = getImgById(meme.selectedImgId)

    const elSelectedImg = new Image()
    elSelectedImg.src = img.url

    gSelectedImg = elSelectedImg

    elSelectedImg.onload = () => {
        gElCanvas.height = (elSelectedImg.naturalHeight / elSelectedImg.naturalWidth) * gElCanvas.width

        toggleEditorAndGallery()
        setDefaultLinePos()
        gIsLineSelected = true
        renderMeme()
    }
}