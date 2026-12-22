'use strict';

let gfileSuffixCounter = 0
let gIsLineSelected = false

function renderMeme() {
    const meme = getMeme()
    const linesCount = meme.lines.length
    const lines = meme.lines
    let line = meme.lines[meme.selectedLineIdx]
    const img = gSelectedImg

    gCtx.drawImage(img, 0, 0, gElCanvas.width, gElCanvas.height)


    lines.forEach(line => drawText(line.txt, line.color, line.size, line.pos.x, line.pos.y, line))

    if (gIsLineSelected) {

        if (meme.selectedLineIdx > linesCount - 1) {
            meme.selectedLineIdx = 0
            line = meme.lines[meme.selectedLineIdx]
        }

        // const recWidth = line.bounds.width * 1.1
        // const recHeight = line.bounds.height * 1.4
        const recWidth = line.bounds.width + 20
        const recHeight = line.bounds.height + 20
        const recPosX = line.pos.x - line.bounds.posX - 10
        const recPosy = line.pos.y - line.bounds.posY - 10

        drawRect(recPosX, recPosy, recWidth, recHeight)

    }
}

function drawText(txt, color, size, x, y, txtLine) {
    gCtx.lineWidth = 1.5
    gCtx.strokeStyle = 'black'
    gCtx.fillStyle = color
    gCtx.font = `${size}px impact`
    gCtx.textAlign = txtLine.align
    gCtx.textBaseline = 'middle'

    gCtx.fillText(txt, x, y)
    gCtx.strokeText(txt, x, y)
    const metrics = gCtx.measureText(txt)

    const width = metrics.actualBoundingBoxLeft + metrics.actualBoundingBoxRight
    const height = metrics.actualBoundingBoxAscent + metrics.actualBoundingBoxDescent
    const posX = metrics.actualBoundingBoxLeft
    const posY = metrics.actualBoundingBoxAscent

    txtLine.bounds = { width, height, posX, posY }

}

function onChangeAlignment(elBtn) {
    const meme = getMeme()
    let line = meme.lines[meme.selectedLineIdx]

    if (elBtn.classList.contains('align-left')) {
        line.align = 'left'

    } else if (elBtn.classList.contains('align-center')) {
        line.align = 'center'

    } else  line.align = 'right'

    renderMeme()
}

function onAddText(elInput) {
    const txt = elInput.value
    setLineTxt(txt)
    renderMeme()
}

function onSetColor(elColor) {
    setColor(elColor)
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

function onAddLine() {
    addLine()
    renderMeme()
}

function onSwitchLine() {
    const meme = getMeme()
    meme.selectedLineIdx++
    gIsLineSelected = true
    renderMeme()
}

function drawRect(x, y, w, h) {
    gCtx.strokeStyle = 'black'
    gCtx.strokeRect(x, y, w, h)
}

function onDown(ev) {
    const pos = getEvPos(ev)
    console.log('pos:', pos)
}

function onDownloadMeme(elLink) {
    const dataUrl = gElCanvas.toDataURL()
    elLink.href = dataUrl
    gfileSuffixCounter += 1
    elLink.download = `Meme-0${gfileSuffixCounter}`
}

function getEvPos(ev) {
    const TOUCH_EVS = ['touchstart', 'touchmove', 'touchend']

    let pos = {
        x: ev.offsetX,
        y: ev.offsetY,
    }

    if (TOUCH_EVS.includes(ev.type)) {
        // Prevent triggering the mouse ev
        ev.preventDefault()
        // Gets the first touch point
        ev = ev.changedTouches[0]
        // Calc the right pos according to the touch screen
        pos = {
            x: ev.pageX - ev.target.offsetLeft - ev.target.clientLeft,
            y: ev.pageY - ev.target.offsetTop - ev.target.clientTop,
        }
    }
    return pos
}
