'use strict';

let gElCanvas
let gCtx


function onInit() {
    gElCanvas = document.querySelector('canvas')
    gCtx = gElCanvas.getContext('2d')
    
    gElCanvas.addEventListener('dblclick', onDoubleClick)


    renderGallery()
    renderKeywords()
    renderSavedMemes()
    // renderMeme()
}

function toggleEditorAndGallery() {
    const elEditor = document.querySelector('.meme-editor')
    const elGallery = document.querySelector('.meme-gallery')

    elEditor.hidden = !elEditor.hidden
    elGallery.hidden = !elGallery.hidden
}

function toggleEditorAndSaveMemes() {
    const elEditor = document.querySelector('.meme-editor')
    const elSavedMemes = document.querySelector('.meme-saved')

    elEditor.hidden = !elEditor.hidden
    elSavedMemes.hidden = !elSavedMemes.hidden
}

function onSetLang(lang) {
    setLang(lang)

    document.documentElement.lang = lang
    document.documentElement.dir = lang === 'he' ? 'rtl' : 'ltr'

    doTrans()
}

function toggleMobileMenu() {
    document.body.classList.toggle('menu-open')
}


document.querySelector('.gallery-link').addEventListener('click', () => {
    if (document.body.classList.contains('menu-open')) toggleMobileMenu()
})

document.querySelector('.saved-link').addEventListener('click', () => {
    if (document.body.classList.contains('menu-open')) toggleMobileMenu()
})


