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
    { id: 1, url: 'imgs/asta.jpeg', keywords: ['black-clover', 'asta'] },
    { id: 2, url: 'imgs/bleach.jpeg', keywords: ['bleach'] },
    { id: 3, url: 'imgs/code.jpeg', keywords: ['code', 'shadow'] },
    { id: 4, url: 'imgs/demonslayer2.jpeg', keywords: ['demon-slayer'] },
    { id: 5, url: 'imgs/gojo.jpeg', keywords: ['gojo', 'jujutsu kaisen'] },
    { id: 6, url: 'imgs/gojo2.jpeg', keywords: ['gojo', 'jujutsu kaisen'] },
    { id: 7, url: 'imgs/gojo3.jpeg', keywords: ['gojo', 'jujutsu kaisen'] },
    { id: 8, url: 'imgs/hero-academia.jpeg', keywords: ['hero', 'hero-academia'] },
    { id: 9, url: 'imgs/itachi.jpeg', keywords: ['naruto', 'itachi'] },
    { id: 10, url: 'imgs/kuji.jpeg', keywords: ['kuji', 'TougenAnki'] },
    { id: 11, url: 'imgs/luffy.jpeg', keywords: ['one-piece', 'luffy'] },
    { id: 12, url: 'imgs/luffy2.jpeg', keywords: ['one-piece', 'luffy'] },
    { id: 13, url: 'imgs/luffy3.jpeg', keywords: ['one-piece', 'luffy'] },
    { id: 14, url: 'imgs/naji2.jpeg', keywords: ['naji', 'football'] },
    { id: 15, url: 'imgs/obito.jpeg', keywords: ['naruto', 'obito'] },
    { id: 16, url: 'imgs/Samurai.jpeg', keywords: ['samurai'] },
    { id: 17, url: 'imgs/shiki.jpeg', keywords: ['shiki', 'TougenAnki'] },
    { id: 18, url: 'imgs/solo2.jpeg', keywords: ['solo-leveling', 'jinwoo'] },
    { id: 19, url: 'imgs/solo.jpeg', keywords: ['solo-leveling', 'jinwoo'] },
    { id: 20, url: 'imgs/Sukuna.jpeg', keywords: ['sukuna', 'jujutsu kaisen'] },
    { id: 21, url: 'imgs/trigun.jpeg', keywords: ['trigun', 'action'] },
]

let gMeme = {
    selectedImgId: 1,
    selectedLineIdx: 0,
    lines: []
}

let gKeywordSearchCountMap = { 'luffy': 9, 'TougenAnki': 4, 'football': 2, 'naruto': 8, 'jinwoo': 5,}

function getMeme() {
    return gMeme
}

function setMeme(meme) {
    gMeme = structuredClone(meme)
}

 function setNewFontSize(fontSize) {
    gMeme.lines[gClickedLineIdx].size = fontSize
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
        color: 'green',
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
    // console.log('checking..')
    const lines = gMeme.lines
    return lines.findIndex(line => {
        if (clickedPos.x >= (line.pos.x - line.bounds.posX) && clickedPos.x <= (line.pos.x - line.bounds.posX + line.bounds.width)
            && clickedPos.y >= (line.pos.y - line.bounds.posY) && clickedPos.y <= (line.pos.y - line.bounds.posY + line.bounds.height)) {
            return line
        }
    })
}

function isRecHandleClicked(clickedPos) {
    // console.log('checking..')

    const handleWidth = gResizeHandles.handleWidth
    const handleHeight = gResizeHandles.handleHeight
    const handles = gResizeHandles.recHandles

    return handles.some(handle => {
        return clickedPos.x >= (handle.x) && clickedPos.x <= (handle.x + handleWidth) &&
                clickedPos.y >= (handle.y) && clickedPos.y <= (handle.y + handleHeight)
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