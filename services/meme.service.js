'use strict';

let gImgs = [
    { id: 1, url: 'imgs/1.jpg', keywords: ['funny', 'politics'] },
    { id: 1, url: 'imgs/1.jpg', keywords: ['funny', 'politics'] },
    { id: 2, url: 'imgs/2.jpg', keywords: ['cute', 'dogs'] },
    { id: 2, url: 'imgs/2.jpg', keywords: ['cute', 'dogs'] },
    { id: 2, url: 'imgs/2.jpg', keywords: ['cute', 'dogs'] },
]

let gMeme = {
    selectedImgId: 1,
    selectedLineIdx: 0,
    lines: [
        {
            txt: 'Add Text Here',
            size: 40,
            color: 'red',
            align: 'center',
            font: 'impact',
            pos: { x: null, y: null },
            bounds: { width: null, height: null },
            isUnderLine: false,
            isDrag: false,
        },
        {
            txt: 'Add Text Here',
            size: 45,
            color: 'red',
            align: 'center',
            font: 'impact',
            pos: { x: null, y: null },
            bounds: { width: null, height: null },
            isUnderLine: false,
            isDrag: false,
        },
    ]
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
    gMeme.lines.push({
        txt: 'Add Text Here',
        size: 45,
        color: 'red',
        align: 'center',
        font: 'impact',
        pos: { x: gElCanvas.width * 0.5, y: gElCanvas.height * 0.5 },
        bounds: { width: null, height: null },
        isUnderLine: false,
        isDrag: false,
    })

    gMeme.selectedLineIdx = gMeme.lines.length - 1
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