'use strict';

const gSentences = [
    'Well, that escalated quickly',
    'I regret nothing',
    'Not my problem',
    'Just act normal',
    'Here we go again',
    'I need a vacation',
    'That was personal',
    'Nobody saw that',
    'Trust the process',
    'Mission failed successfully',
    'I have no idea',
    'It is what it is',
    'My brain has left the chat',
    'Everything is fine',
    'Plot twist',
    'What could possibly go wrong?',
    'I chose violence today',
    'Absolutely not',
    'Wait, what?',
]

let gImgs = [
    { id: 1, url: 'imgs/1.jpg', keywords: ['funny', 'cats'] },
    { id: 2, url: 'imgs/2.jpg', keywords: ['funny', 'dogs'] },
    { id: 3, url: 'imgs/3.jpg', keywords: ['cute', 'dogs', 'baby'] },
    { id: 4, url: 'imgs/4.jpg', keywords: ['cute', 'politics'] },
    { id: 5, url: 'imgs/5.jpg', keywords: ['cute', 'baby'] },
]

let gMeme = {
    selectedImgId: 1,
    selectedLineIdx: 0,
    lines: []
}

let gKeywordSearchCountMap = { 'funny': 9, 'cats': 4, 'baby': 2, 'politics': 8, 'dogs': 5, 'cute': 10 }

function getMeme() {
    return gMeme
}

function getImgs(FilterBy = {}) {
    let imgs = gImgs

    const txt = FilterBy.txt

    imgs = _filterImgs(txt)

    return imgs
}

function getKeywords() {
    return gKeywordSearchCountMap
}

function getSentences() {
    return gSentences
}

function _filterImgs(txt) {
    let imgs = gImgs

    if (txt) {
        const regex = new RegExp(txt, 'i')
        imgs = imgs.filter(img => regex.test(img.keywords))
    }

    return imgs
}

function getImgById(imgId) {
    return gImgs.find(img => img.id === imgId)
}

function setLineTxt(txt) {
    gMeme.lines[gMeme.selectedLineIdx].txt = txt
}

function setEmojiLine(emoji) {
    gMeme.lines[gMeme.selectedLineIdx].txt += emoji
}

function setImg(imgId) {
    const selectedImg = gImgs.find(img => img.id === imgId)
    gMeme.selectedImgId = selectedImg.id
}

function setColor(color) {
    gMeme.lines[gMeme.selectedLineIdx].color = color
}

function setFont(font) {
    gMeme.lines[gMeme.selectedLineIdx].font = font
}

function addLine() {
    const offset = gMeme.lines.length * 20
    gMeme.lines.push({
        txt: 'Add Text Here',
        size: 45,
        color: 'red',
        align: 'center',
        font: 'impact',
        pos: { x: gElCanvas.width * 0.5 + offset, y: gElCanvas.height * 0.5 + offset },
        bounds: { width: null, height: null },
        isUnderLine: false,
        isDrag: false,
    })

    if (gMeme.lines.length === 0) {
        gMeme.selectedLineIdx = 0
    } else {
        gMeme.selectedLineIdx = gMeme.lines.length - 1
    }
}

function clearAllLines() {
    gMeme.lines = []
}

function deleteLine() {
    gMeme.lines.splice(gMeme.selectedLineIdx, 1)
}

function isLineClicked(clickedPos) {
    console.log('checking..')
    const lines = gMeme.lines
    return lines.findIndex(line => {
        if (clickedPos.x >= (line.pos.x - line.bounds.posX) && clickedPos.x <= (line.pos.x - line.bounds.posX + line.bounds.width)
            && clickedPos.y >= (line.pos.y - line.bounds.posY) && clickedPos.y <= (line.pos.y - line.bounds.posY + line.bounds.height)) {
            return line
        }
    })
}

function setLineDrag(isDrag, lineIdx) {
    gMeme.lines[lineIdx].isDrag = isDrag
}

function moveLine(dX, dY) {
    gMeme.lines[gMeme.selectedLineIdx].pos.x += dX
    gMeme.lines[gMeme.selectedLineIdx].pos.y += dY
}

function setDefaultLinePos() {
    const lines = gMeme.lines
    lines[0].pos = { x: gElCanvas.width * 0.5, y: gElCanvas.height * 0.15 }
    lines[1].pos = { x: gElCanvas.width * 0.5, y: gElCanvas.height * 0.85 }
}