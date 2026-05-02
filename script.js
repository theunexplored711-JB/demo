// ─── WORD SPLIT: Section 1 ───────────────────────
const featureDesc = document.querySelector(".feature-desc")
const words = featureDesc.innerText.split(/\s+/).filter(w => w.length > 0)
featureDesc.innerHTML = ''
words.forEach(word => {
    const span = document.createElement('span')
    span.innerText = word
    span.classList.add('word')
    featureDesc.appendChild(span)
})

// ─── WORD SPLIT: Section 2 ───────────────────────
const featureDesc2 = document.querySelector(".feature-desc-2")
const words2 = featureDesc2.innerText.split(/\s+/).filter(w => w.length > 0)
featureDesc2.innerHTML = ''
words2.forEach(word => {
    const span = document.createElement('span')
    span.innerText = word
    span.classList.add('word-2')
    featureDesc2.appendChild(span)
})

// ─── WORD SPLIT: Section 3 ───────────────────────
const featureDesc3 = document.querySelector(".feature-desc-3")
const words3 = featureDesc3.innerText.split(/\s+/).filter(w => w.length > 0)
featureDesc3.innerHTML = ''
words3.forEach(word => {
    const span = document.createElement('span')
    span.innerText = word
    span.classList.add('word-3')
    featureDesc3.appendChild(span)
})

// ─── HERO TIMELINE ───────────────────────────────
let tl = anime.timeline({
    duration: 1500,
    easing: "easeOutExpo"
})

tl.add({
    targets: ".tag",
    translateY: [30, 0],
    opacity: [0, 1],
})
.add({
    targets: ".line-1",
    translateY: [40, 0],
    duration: 600,
    opacity: [0, 1]
}, "-=1000")
.add({
    targets: ".line-2",
    translateY: [40, 0],
    duration: 600,
    opacity: [0, 1]
}, "-=300")
.add({
    // animate the img directly so opacity works correctly
    targets: ".watch",
    opacity: [0, 1],
    duration: 2000
}, "-=500")
.add({
    targets: ".subtitle",
    translateY: [20, 0],
    opacity: [0, 1],
    duration: 1000
}, "-=1000")
.add({
    targets: ".scroll-text",
    translateY: [20, 0],
    opacity: [0, 1],
    duration: 1000
}, "-=500")

// ─── FLOATING WATCH (targets wrapper so it doesn't fight opacity) ───
anime({
    targets: ".watch-float",
    translateY: [-5, 5],
    duration: 2000,
    direction: "alternate",
    easing: "easeInOutSine",
    loop: true
})

// ─── SCREEN SWITCHING ────────────────────────────
let currentScreen = 1

function fadeToScreen(num) {
    if (currentScreen === num) return

    anime({
        targets: `.screen-${currentScreen}`,
        opacity: 0,
        duration: 600,
        easing: "easeOutExpo"
    })
    anime({
        targets: `.screen-${num}`,
        opacity: 1,
        duration: 600,
        easing: "easeOutExpo"
    })

    currentScreen = num
}

// ─── ANIMATION FLAGS (all outside scroll listener!) ──
let s1LabelAnimated = false
let s1TitleAnimated = false
let s1WordsAnimated = false

let s2LabelAnimated = false
let s2TitleAnimated = false
let s2WordsAnimated = false

let s3LabelAnimated = false
let s3TitleAnimated = false
let s3WordsAnimated = false

// ─── SCROLL LISTENER ─────────────────────────────
window.addEventListener("scroll", function () {
    let section1Rect = document.querySelector(".section-1").getBoundingClientRect()
    let section2Rect = document.querySelector(".section-2").getBoundingClientRect()
    let section3Rect = document.querySelector(".section-3").getBoundingClientRect()

    // screen switching — whichever section has passed halfway gets its screen
    if (section3Rect.top <= window.innerHeight * 0.5) {
        fadeToScreen(3)
    } else if (section2Rect.top <= window.innerHeight * 0.5) {
        fadeToScreen(2)
    } else {
        fadeToScreen(1)
    }

    // section 1 progress — how far has section 1 scrolled into view
    // when section1Rect.top = 400 → progress = 0 (not in view yet)
    // when section1Rect.top = 0   → progress = 1 (fully in view)
    let s1Progress = Math.min(Math.max((400 - section1Rect.top) / 400, 0), 1)

    if (s1Progress > 0.1 && !s1LabelAnimated) {
        s1LabelAnimated = true
        anime({
            targets: ".feature-label",
            translateX: [50, 0],   // comes from right
            opacity: [0, 1],
            duration: 800,
            easing: "easeOutExpo"
        })
    }
    if (s1Progress > 0.25 && !s1TitleAnimated) {
        s1TitleAnimated = true
        anime({
            targets: ".feature-title",
            translateX: [50, 0],   // comes from right
            opacity: [0, 1],
            duration: 1000,
            easing: "easeOutExpo"
        })
    }
    if (s1Progress > 0.4 && !s1WordsAnimated) {
        s1WordsAnimated = true
        anime({
            targets: ".word",
            translateY: [20, 0],
            opacity: [0, 1],
            duration: 600,
            delay: anime.stagger(60),
            easing: "easeOutExpo"
        })
    }

    // section 2 progress
    let s2Progress = Math.min(Math.max((400 - section2Rect.top) / 400, 0), 1)

    if (s2Progress > 0.1 && !s2LabelAnimated) {
        s2LabelAnimated = true
        anime({
            targets: ".feature-label-2",
            translateX: [-50, 0],  // comes from LEFT (alternating feel)
            opacity: [0, 1],
            duration: 800,
            easing: "easeOutExpo"
        })
    }
    if (s2Progress > 0.25 && !s2TitleAnimated) {
        s2TitleAnimated = true
        anime({
            targets: ".feature-title-2",
            translateX: [-50, 0],  // comes from left
            opacity: [0, 1],
            duration: 1000,
            easing: "easeOutExpo"
        })
    }
    if (s2Progress > 0.4 && !s2WordsAnimated) {
        s2WordsAnimated = true
        anime({
            targets: ".word-2",
            translateY: [20, 0],
            opacity: [0, 1],
            duration: 600,
            delay: anime.stagger(60),
            easing: "easeOutExpo"
        })
    }

    // section 3 progress — comes from right again (alternating with s2)
    let s3Progress = Math.min(Math.max((400 - section3Rect.top) / 400, 0), 1)

    if (s3Progress > 0.1 && !s3LabelAnimated) {
        s3LabelAnimated = true
        anime({
            targets: ".feature-label-3",
            translateX: [50, 0],
            opacity: [0, 1],
            duration: 800,
            easing: "easeOutExpo"
        })
    }
    if (s3Progress > 0.25 && !s3TitleAnimated) {
        s3TitleAnimated = true
        anime({
            targets: ".feature-title-3",
            translateX: [50, 0],
            opacity: [0, 1],
            duration: 1000,
            easing: "easeOutExpo"
        })
    }
    if (s3Progress > 0.4 && !s3WordsAnimated) {
        s3WordsAnimated = true
        anime({
            targets: ".word-3",
            translateY: [20, 0],
            opacity: [0, 1],
            duration: 600,
            delay: anime.stagger(60),
            easing: "easeOutExpo"
        })
    }
})