'use strict';

let gSelectedImg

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
    const meme = getMeme()
    const imgId = +elImg.dataset.id
    setImg(imgId)

    const img = getImgById(meme.selectedImgId)

    const elSelectedImg = new Image()
    elSelectedImg.src = img.url

    gSelectedImg = elSelectedImg

    elSelectedImg.onload = () => {
        gElCanvas.height = (elSelectedImg.naturalHeight / elSelectedImg.naturalWidth) * gElCanvas.width

        toggleEditorAndGallery()
        setDefaultLinePos()
        gIsLineSelected = true
        document.querySelector('.gallery-link').classList.remove('active')
        renderMeme()
    }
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

    gFilterBy.txt = keywordClicked
    onSearchMeme(keywordClicked)
    renderKeywords()
}

document.querySelector('.gallery-link').addEventListener('click', onShowGallery)

function onShowGallery(ev) {
    document.querySelector('.meme-editor').hidden = true
    document.querySelector('.meme-gallery').hidden = false
    this.classList.add('active')

}