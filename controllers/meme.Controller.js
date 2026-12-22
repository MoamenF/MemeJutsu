'use strict';

let fileSuffixCounter = 0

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
    const meme = getMeme()
    const fontColor = meme.lines[meme.selectedLineIdx].color
    const fontSize = meme.lines[meme.selectedLineIdx].size
    gCtx.lineWidth = 1.5
    gCtx.strokeStyle = 'black'
    gCtx.fillStyle = fontColor
    gCtx.font = `${fontSize}px impact`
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

function onSetColor(elColor) {
    const meme = getMeme()
    meme.lines[meme.selectedLineIdx].color = elColor
    renderMeme()
}

function onChangeFontSize(elBtn) {
    const meme = getMeme()
    let fontSize = meme.lines[meme.selectedLineIdx].size

    if (elBtn.classList.contains('increase-font')) {
        fontSize += 2
        meme.lines[meme.selectedLineIdx].size = fontSize

    } else {
        fontSize -= 2
        meme.lines[meme.selectedLineIdx].size = fontSize
    }
    renderMeme()
}

function onDownloadMeme(elLink) {
    const dataUrl = gElCanvas.toDataURL()
    elLink.href = dataUrl
    fileSuffixCounter += 1
    elLink.download = `Meme-0${fileSuffixCounter}`
}
