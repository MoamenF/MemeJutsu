'use strict';

let gMsgTimeOut
let gfileSuffixCounter = 0
let gIsLineSelected = false
let gStartPos
let gClickedLineIdx
let gRecHandleClicked
let gInitialFontSize
let gInitialDistance
let gIsLineResize = false

let gResizeHandles = {
    handleWidth: 15,
    handleHeight: 15,
    recHandles: []
}


function renderMeme() {
    const meme = getMeme()
    const linesCount = meme.lines.length
    const lines = meme.lines
    let line = meme.lines[meme.selectedLineIdx]
    const img = gSelectedImg

    gCtx.clearRect(0, 0, gElCanvas.width, gElCanvas.height)
    gElCanvas.height = (img.naturalHeight / img.naturalWidth) * gElCanvas.width
    gCtx.drawImage(img, 0, 0, gElCanvas.width, gElCanvas.height)


    lines.forEach(line => {
        drawText(line.txt, line.color, line.size, line.pos.x, line.pos.y, line)

        if (line.isUnderLine) {
            const lineStartX = line.pos.x - line.bounds.posX - 10
            const lineStartY = line.pos.y + line.bounds.posY + 5
            const lineEndX = lineStartX + line.bounds.width + 20
            const lineEndY = lineStartY

            drawLine(lineStartX, lineStartY, lineEndX, lineEndY)
        }
    })

    if (gIsLineSelected) {

        if (meme.selectedLineIdx > linesCount - 1) {
            meme.selectedLineIdx = 0
            line = meme.lines[meme.selectedLineIdx]
        }
        const inputTxt = line.txt ? line.txt : ''
        document.querySelector('.meme-txt-input').value = inputTxt
        document.querySelector('.color-label').style.setProperty('--color-neutral-base', line.color)

        const recWidth = line.bounds.width + 20
        const recHeight = line.bounds.height + 20
        const recPosX = line.pos.x - line.bounds.posX - 10
        const recPosY = line.pos.y - line.bounds.posY - 10

        const recHandleWidth = gResizeHandles.handleWidth
        const recHandleHeight = gResizeHandles.handleHeight
        const recHandles = [
            { x: recPosX - recHandleWidth * 0.5, y: recPosY - recHandleHeight * 0.5 }, //top-left
            { x: recPosX + recWidth - recHandleWidth * 0.5, y: recPosY - recHandleHeight * 0.5 }, //top-right
            { x: recPosX - recHandleWidth * 0.5, y: recPosY + recHeight - recHandleHeight * 0.5 }, //bottom-left
            { x: recPosX + recWidth - recHandleWidth * 0.5, y: recPosY + recHeight - recHandleHeight * 0.5 }, //bottom-right
        ]

        gResizeHandles.recHandles = recHandles

        drawRect(recPosX, recPosY, recWidth, recHeight)

        recHandles.forEach(recHandle => {
            drawRectHandles(recHandle.x, recHandle.y, recHandleWidth, recHandleHeight)
        })
    }
}

function drawText(txt, color, size, x, y, txtLine) {
    gCtx.lineWidth = 1
    gCtx.strokeStyle = 'black'
    gCtx.fillStyle = color
    gCtx.font = `${size}px ${txtLine.font}`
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

function drawLine(x, y, xEnd, yEnd) {
    gCtx.beginPath()
    gCtx.moveTo(x, y)
    gCtx.lineTo(xEnd, yEnd)
    gCtx.lineWidth = 3
    gCtx.strokeStyle = 'black'
    gCtx.stroke()
}

function drawRect(x, y, w, h) {
    gCtx.strokeStyle = '#0468f4'
    gCtx.strokeRect(x, y, w, h)
}

function drawRectHandles(x, y, w, h) {
    gCtx.fillStyle = '#0468f4'
    gCtx.fillRect(x, y, w, h)
}

function onChangeAlignment(elBtn) {
    const meme = getMeme()
    let line = meme.lines[meme.selectedLineIdx]

    if (elBtn.classList.contains('align-left')) {
        line.align = 'left'

    } else if (elBtn.classList.contains('align-center')) {
        line.align = 'center'

    } else line.align = 'right'

    renderMeme()
}

function onAddText(elInput) {
    const txt = elInput.value
    setLineTxt(txt)
    renderMeme()
    updateInlineInputBounds()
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
    gIsLineSelected = true
    renderMeme()
}

function onDeleteLine() {
    deleteLine()
    renderMeme()
}

function onSwitchLine() {
    document.querySelector('.meme-txt-input').value = ''
    const meme = getMeme()
    meme.selectedLineIdx++
    gIsLineSelected = true


    renderMeme()
}

function onAddUnderLine() {
    // gIsUnderLine = !gIsUnderLine
    const meme = getMeme()
    let line = meme.lines[meme.selectedLineIdx]
    line.isUnderLine = !line.isUnderLine
    renderMeme()
}

function onMemeFont(elFont) {
    console.log('elFont:', elFont)
    setFont(elFont)
    renderMeme()
}



function onDown(ev) {
    const meme = getMeme()
    const lines = meme.lines
    const pos = getEvPos(ev)

    const clickedLineIdx = isLineClicked(pos)

    if (isRecHandleClicked(pos)) {
        gIsLineResize = true
        document.body.style.cursor = 'ns-resize'
        gInitialFontSize = lines[meme.selectedLineIdx].size

        const distance = Math.sqrt(
            (lines[meme.selectedLineIdx].pos.x - pos.x) ** 2 +
            (lines[meme.selectedLineIdx].pos.y - pos.y) ** 2
        )

        gInitialDistance = distance

        return
    }

    if (clickedLineIdx === -1 && !gIsLineResize) {
        const elCanvasInput = document.querySelector('.canvas-txt-input')
        elCanvasInput.hidden = true
        gIsLineSelected = false
        gIsLineResize = false
        meme.selectedLineIdx = null
        renderMeme()
        return
    }

    gIsLineSelected = true
    const clickedLine = lines[clickedLineIdx]
    meme.selectedLineIdx = clickedLineIdx
    document.querySelector('.meme-txt-input').value = clickedLine.txt
    document.querySelector('.meme-txt-color').value = clickedLine.color

    setLineDrag(true, clickedLineIdx)

    gClickedLineIdx = clickedLineIdx
    gStartPos = pos
    document.body.style.cursor = 'move'
    renderMeme()
    document.addEventListener('keydown', onKeyDown)


}

function onMove(ev) {
    const meme = getMeme()
    const lines = meme.lines
    const pos = getEvPos(ev)

    if (gIsLineResize) {
        const clickedLine = lines[gClickedLineIdx]
        console.log('clickedLine:', clickedLine)
        const newDistance = Math.sqrt(
            (clickedLine.pos.x - pos.x) ** 2 +
            (clickedLine.pos.y - pos.y) ** 2
        )

        const newFontSize = gInitialFontSize * (newDistance / gInitialDistance)

        setNewFontSize(newFontSize)

        renderMeme()

        return
    }

    const { isDrag } = meme.lines[gClickedLineIdx]
    if (!isDrag) return


    const dX = pos.x - gStartPos.x
    const dY = pos.y - gStartPos.y

    moveLine(dX, dY)

    gStartPos = pos
    renderMeme()
}

function onUp(ev) {
    gIsLineResize = false
    document.body.style.cursor = 'default'
    setLineDrag(false, gClickedLineIdx)

}

function onDoubleClick(ev) {
    console.log('DoubleClick')
    const elCanvasInput = document.querySelector('.canvas-txt-input')


    const meme = getMeme()
    const lines = meme.lines
    const pos = getEvPos(ev)

    gIsLineSelected = true
    const clickedLineIdx = isLineClicked(pos)
    gClickedLineIdx = clickedLineIdx

    if (clickedLineIdx === -1) {
        console.log('-1')

        gIsLineSelected = false
        meme.selectedLineIdx = null
        renderMeme()
        return
    }

    const line = lines[clickedLineIdx]
    console.log('lines[clickedLineIdx]:', line)

    updateInlineInputBounds()

    elCanvasInput.style.fontSize = `${line.size}px`
    elCanvasInput.style.color = line.color
    elCanvasInput.style.webkitTextStroke = '1px black'
    elCanvasInput.style.textAlign = line.align
    elCanvasInput.style.fontFamily = line.font

    elCanvasInput.value = line.txt
    elCanvasInput.hidden = false
    elCanvasInput.focus()
    elCanvasInput.select()

}

function updateInlineInputBounds() {
    const elCanvasInput = document.querySelector('.canvas-txt-input')
    const meme = getMeme()
    const lines = meme.lines

    const line = lines[gClickedLineIdx]

    elCanvasInput.style.left = `${line.pos.x - line.bounds.posX + 1}px`
    elCanvasInput.style.top = `${line.pos.y - line.bounds.posY}px`
    elCanvasInput.style.width = `${line.bounds.width}px`
    elCanvasInput.style.height = `${line.bounds.height}px`
}


function onDownloadMeme(elLink) {
    gIsLineSelected = false
    renderMeme()
    const dataUrl = gElCanvas.toDataURL()
    elLink.href = dataUrl
    gfileSuffixCounter += 1
    elLink.download = `Meme-0${gfileSuffixCounter}`
}

function onSaveMeme() {
    const dataUrl = gElCanvas.toDataURL()
    saveMeme(dataUrl)
    renderSavedMemes()
    flashMsg('saved')
}

async function onShareMeme() {
    try {
        const dataUrl = gElCanvas.toDataURL('image/png')
        const base64 = dataUrl.split(',')[1]

        const bytes = Uint8Array.from(atob(base64), char => char.charCodeAt(0))

        const file = new File([bytes], 'MemeJutsu.png', {
            type: 'image/png'
        })

        if (navigator.share && navigator.canShare?.({ files: [file] })) {
            await navigator.share({
                files: [file],
                title: 'MemeJutsu'
            })
        } else {
            alert('Sharing is not supported on this browser. Please use Download.')
        }
    } catch (err) {
        if (err.name !== 'AbortError') {
            console.error('Sharing failed:', err)
        }
    }
}

function onKeyDown(ev) {
    switch (ev.key) {
        case 'ArrowUp':
            moveLine(0, -3)
            break;

        case 'ArrowDown':
            moveLine(0, 3)
            break;

        case 'ArrowLeft':
            moveLine(-3, 0)
            break;

        case 'ArrowRight':
            moveLine(3, 0)
            break;
    }
    renderMeme()
}

function onSetEmojiLine(elBtn) {
    const emoji = elBtn.textContent
    document.querySelector('.meme-txt-input').value = emoji
    setEmojiLine(emoji)
    renderMeme()
}

function flashMsg(msg) {
    const elMsg = document.querySelector('.flash-msg')
    elMsg.innerText = `you successfully ${msg} your Meme`

    elMsg.classList.add('show')

    gMsgTimeOut = setTimeout(() => {
         elMsg.classList.remove('show')   
    }, 2000);
}

function getEvPos(ev) {
    const TOUCH_EVS = ['touchstart', 'touchmove', 'touchend']
    const rect = gElCanvas.getBoundingClientRect()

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
            x: ev.clientX - rect.left,
            y: ev.clientY - rect.top,
        }
    }
    return pos
}

const emojies = ['😍', '😂', '🔥', '😆']
const elStickers = document.querySelector('.stickers')

const strHTMLs = emojies.map(emoji => `<button class="emoji" onclick="onSetEmojiLine(this)">${emoji}</button>`)
elStickers.innerHTML = strHTMLs.join('')
