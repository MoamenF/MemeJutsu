'use strict';

let gImgs = [
    { id: 1, url: 'imgs/1.jpg', keywords: ['funny', 'politics'] },
    { id: 2, url: 'imgs/2.jpg', keywords: ['cute', 'dog'] },
]

let gMeme = {
    selectedImgId: 1,
    selectedLineIdx: 0,
    lines: [
        {
            txt: 'Cant get fired',
            size: 40,
            color: 'red',
            align: 'center',
            pos: { x: null, y: null },
            bounds: {width: null, height: null},
        },
        {
            txt: 'If you dont have a job',
            size: 45,
            color: 'red',
            align: 'center',
            pos: { x: null, y: null },
            bounds: {width: null, height: null},
        },
    ]
}

let gKeywordSearchCountMap = { 'funny': 12, 'cat': 16, 'baby': 2, 'politics': 8, }

function getMeme() {
    return gMeme
}

function getImgById(imgId) {
    return gImgs.find(img => img.id === imgId)
}

function setLineTxt(txt) {
    console.log('gMeme.selectedLineIdx:', gMeme.selectedLineIdx)
    gMeme.lines[gMeme.selectedLineIdx].txt = txt
}

function setImg(imgId) {
    const selectedImg = gImgs.find(img => img.id === imgId)
    gMeme.selectedImgId = selectedImg.id
}

function setColor(color) {
    gMeme.lines[gMeme.selectedLineIdx].color = color
}

function addLine() {
    gMeme.lines.push({
        txt: 'Add Text Here',
        size: 45,
        color: 'red',
        align: 'center',
        pos: { x: gElCanvas.width * 0.5, y: gElCanvas.height * 0.5 },
        bounds: {width: null, height: null},
    })

    gMeme.selectedLineIdx = gMeme.lines.length - 1
}

function setDefaultLinePos() {
    const lines = gMeme.lines
    lines[0].pos = { x: gElCanvas.width * 0.5, y: gElCanvas.height * 0.15 }
    lines[1].pos = { x: gElCanvas.width * 0.5, y: gElCanvas.height * 0.85 }
}