'use strict';

let gSelectedImg
let gIsRandomMeme = false

let gFilterBy = { txt: '' }

function renderGallery() {
    const imgs = getImgs(gFilterBy)

    const strHTMLs = imgs.map(img => `
        <article class="meme-img">
            <img src="${img.url}" data-id="${img.id}" alt="${img.keywords.join(' ')}" onclick="onImgSelect(this)">
        </article>  
    `)
    document.querySelector('.meme-grid-container').innerHTML = strHTMLs.join('')
}

function onImgSelect(elImg) {
    let img
    if (!gIsRandomMeme) {
        const meme = getMeme()
        const imgId = +elImg.dataset.id
        setImg(imgId)
        img = getImgById(meme.selectedImgId)
        gIsLineSelected = true
        gClickedLineIdx = 0
        clearAllLines()

    } else {
        img = elImg
        gIsLineSelected = false
    }

    const elSelectedImg = new Image()
    

    gSelectedImg = elSelectedImg

    elSelectedImg.onload = () => {
        gElCanvas.height = (elSelectedImg.naturalHeight / elSelectedImg.naturalWidth) * gElCanvas.width

        if (!gIsRandomMeme) {
            addLine()
            
        }else setDefaultLinePos()  
        
        toggleEditorAndGallery()
        document.querySelector('.gallery-link').classList.remove('active')
        renderMeme()
    }

    elSelectedImg.src = img.url
}

function onSearchMeme(filterBy) {
    if (filterBy.txt !== undefined) gFilterBy.txt = filterBy.txt

    renderGallery()
}

function renderKeywords() {
    const keywordsCountMap = getKeywords()
    const keywords = Object.keys(keywordsCountMap)

    const strHTMLs = keywords.map((keyword, idx) => {
        const keywordCount = keywordsCountMap[keyword]
        const fontSize = Math.min(16 + keywordCount, 34)

        return `<button onclick="onKeywordClick(this.value)" data-filter="${keyword}" value="${keyword}" class="keyword keyword-${idx}" style="font-size: ${fontSize}px">${keyword}</button>
    `})

    document.querySelector('.meme-filter-keywords').innerHTML = strHTMLs.join('')
}

function onKeywordClick(keywordClicked) {
    const keywordsCountMap = getKeywords()

    keywordsCountMap[keywordClicked]++

    document.querySelector('.meme-search-input').value = keywordClicked
    gFilterBy.txt = keywordClicked
    onSearchMeme(keywordClicked)
    renderKeywords()
}

document.querySelector('.gallery-link').addEventListener('click', onShowGallery)

function onShowGallery(ev) {
    document.querySelector('.meme-editor').hidden = true
    document.querySelector('.meme-gallery').hidden = false
    document.querySelector('.meme-saved').hidden = true
    document.querySelector('.saved-link').classList.remove('active')
    this.classList.add('active')
    gIsRandomMeme = false
    clearAllLines()
}

function onClearInput() {
    document.querySelector('.meme-search-input').value = ''
    gFilterBy.txt = ''
    renderGallery()
}

function onRandomMeme() {
    gIsRandomMeme = true

    for (let i = 0; i < 2; i++) {
        addLine()
    }

    const meme = getMeme()
    const lines = meme.lines

    let sentences = getSentences()
    let imgs = getImgs()

    const randomImg = getRandomItem(imgs)
    onImgSelect(randomImg)

    lines.forEach(line => {
        const randomSentence = getRandomItem(sentences)
        line.txt = randomSentence
    })

    setDefaultLinePos()
    document.querySelector('.gallery-link').classList.remove('active')
    renderMeme()

}