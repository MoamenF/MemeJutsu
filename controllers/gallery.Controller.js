'use strict';

function renderGallery() {
    let strHTMLs = gImgs.map(img => `
        <article class="meme-img">
            <img src="${img.url}" data-id="${img.id}" alt="${img.keywords.join(' ')}" onclick="onImgSelect(this)">
        </article>  
    `)
    document.querySelector('.meme-grid-container').innerHTML = strHTMLs.join('')
}

function onImgSelect(elImg) {
    const imgId = +elImg.dataset.id
    setImg(imgId)
    toggleEditorAndGallery()
    renderMeme()
}