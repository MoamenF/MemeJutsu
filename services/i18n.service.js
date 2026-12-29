'use strict';

const gTrans = {
    gallery: {
        en: 'Gallery',
        he: 'גלריה'
    },
    saved: {
        en: 'Saved',
        he: 'שמורים'
    },
    about: {
        en: 'About',
        he: 'אודות'
    },
    download: {
        en: 'Download',
        he: 'הורדה'
    },
    share: {
        en: 'Share',
        he: 'שתף'
    },
    save: {
        en: 'Save',
        he: 'שמור'
    },
    flexible: {
        en: 'Flexible',
        he: 'מימ אקראי'
    },
}

let gCurrLang = 'en'

function setLang(lang) {
    gCurrLang = lang
}

function getTrans(transKey) {
    return gTrans[transKey]?.[gCurrLang] ?? transKey
}

function getTrans(transKey) {
    return gTrans[transKey]?.[gCurrLang] ?? transKey
}

function doTrans() {
    const els = document.querySelectorAll('[data-trans]')

    els.forEach(el => {
        const transKey = el.dataset.trans
        el.textContent = getTrans(transKey)
    })
    if (document.body.classList.contains('menu-open')) toggleMobileMenu()
}