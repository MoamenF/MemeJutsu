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
            color: 'red'
        },
        {
            txt: 'If you dont have a job',
            size: 40,
            color: 'red'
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
    gMeme.lines[gMeme.selectedLineIdx].txt = txt
}

function setImg(imgId) {
    const selectedImg = gImgs.find(img => img.id === imgId)
    gMeme.selectedImgId = selectedImg.id
}
