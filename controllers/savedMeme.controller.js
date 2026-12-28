'use strict';

function renderSavedMemes() {
    let savedMemes = getSavedMeme()

    let strHTMLs = savedMemes.map(savedMeme => `
        <div class="saved-meme-card">
            <button class="remove-saved-meme" onclick="onRemoveSavedMeme('${savedMeme.id}')">X</button>
            <img class="saved-meme" onclick="onSelectSavedMeme('${savedMeme.id}')" src="${savedMeme.img}">
        </div>

    `)
    document.querySelector('.meme-saved-container').innerHTML = strHTMLs.join('')
}

function onRemoveSavedMeme(memeId) {
    removeSavedMeme(memeId)
    renderSavedMemes()
}

function onSelectSavedMeme(memId) {
    const selectedMeme = getMemeById(memId)
    console.log('selectedMeme:', selectedMeme)
    const img = new Image()
    img.onload = () => {
        gSelectedImg = img
        setMeme(selectedMeme.meme)
        renderMeme()
    }

    // coverCanvasWithImg(img)
    const imgUrl = getImgById(selectedMeme.meme.selectedImgId).url
    console.log('imgUrl:', imgUrl)
    img.src = imgUrl

    toggleEditorAndSaveMemes()
    document.querySelector('.saved-link').classList.remove('active')
}

// function coverCanvasWithImg(img) {
//     gCtx.clearRect(0, 0, gElCanvas.width, gElCanvas.height)
//     gElCanvas.height = (img.naturalHeight / img.naturalWidth) * gElCanvas.width
//     gCtx.drawImage(img, 0, 0, gElCanvas.width, gElCanvas.height)
// }

document.querySelector('.saved-link').addEventListener('click', onShowSaved)

function onShowSaved() {
    document.querySelector('.meme-editor').hidden = true
    document.querySelector('.meme-gallery').hidden = true
    document.querySelector('.meme-saved').hidden = false
    document.querySelector('.gallery-link').classList.remove('active')
    this.classList.add('active')

}