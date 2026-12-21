'use strict';


function renderMeme() {
    const meme = getMeme()
    const img = getImgById(meme.selectedImgId)

    const elImg = new Image()
    elImg.src = img.url

    elImg.onload = () => {
        gElCanvas.height = (elImg.naturalHeight / elImg.naturalWidth) * gElCanvas.width
        gCtx.drawImage(elImg, 0, 0, gElCanvas.width, gElCanvas.height)

        const txt = meme.lines[meme.selectedLineIdx].txt
        drawText(txt, gElCanvas.width / 2, gElCanvas.height / 7)
    }
}

function drawText(txt, x, y) {
    gCtx.lineWidth = 1.5
    gCtx.strokeStyle = 'black'
    gCtx.fillStyle = 'white'
    gCtx.font = '35px impact'
    gCtx.textAlign = 'center'
    // gCtx.textBaseline = 'middle'

    gCtx.fillText(txt, x, y)
    gCtx.strokeText(txt, x, y)
}

function onAddText(elInput) {
    const txt = elInput.value
    setLineTxt(txt)
    renderMeme()
}
