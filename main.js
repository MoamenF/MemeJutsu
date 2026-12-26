'use strict';

let gElCanvas
let gCtx


function onInit() {
    gElCanvas = document.querySelector('canvas')
    gCtx = gElCanvas.getContext('2d')

    renderGallery()
    renderKeywords()
    // renderMeme()
}

function toggleEditorAndGallery() {
    const elEditor = document.querySelector('.meme-editor')
    const elGallery = document.querySelector('.meme-gallery')

    elEditor.hidden = !elEditor.hidden
    elGallery.hidden = !elGallery.hidden
}


