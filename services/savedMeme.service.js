'use strict';

const STORAGE_KEY = 'memeDB'

let gSavedMemes = loadFromStorage(STORAGE_KEY) || []

function getSavedMeme() {
    return gSavedMemes
}

function getMemeById(savedMemeId) {
    gSavedMemes = loadFromStorage(STORAGE_KEY)
    return gSavedMemes.find(savedMeme => savedMeme.id === savedMemeId)
}

function removeSavedMeme(savedMemeId) {
    const savedMemeIdx = gSavedMemes.findIndex(savedMeme => savedMeme.id === savedMemeId)
    if (savedMemeIdx !== -1) gSavedMemes.splice(savedMemeIdx, 1)
    _saveMemeToStorage()
}

function saveMeme(data) {
    const newMeme = _createMeme(data)
    gSavedMemes.unshift(newMeme)

    _saveMemeToStorage()
}

function _createMeme(data) {
    console.log('working')
    return {
        id: 'meme' + getRandomInt(100, 900),
        img: data,
        meme: structuredClone(getMeme())
    }
}

function _saveMemeToStorage() {
    saveToStorage(STORAGE_KEY, gSavedMemes)
}