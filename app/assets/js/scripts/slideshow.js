/**
 * 배경 슬라이드쇼
 *
 * app/assets/images/backgrounds 폴더 안의 그림(jpg, jpeg, png, webp, gif)을
 * 이름 순서대로 천천히 확대하면서 부드럽게 바꿔가며 계속 보여줍니다.
 * 그림을 바꾸려면 폴더 안의 파일만 바꾸면 됩니다. (권장 크기 1920x1080)
 */
const SLIDESHOW_INTERVAL_MS = 8000   // 한 장을 보여주는 시간 (8초)
const SLIDESHOW_FADE_MS = 1500       // 바뀔 때 겹쳐지는 시간 (1.5초)

function startBackgroundSlideshow(){
    const fs = require('fs')
    const path = require('path')

    const dir = path.join(__dirname, 'assets', 'images', 'backgrounds')
    let files = []
    try {
        files = fs.readdirSync(dir)
            .filter(f => /\.(jpe?g|png|webp|gif)$/i.test(f))
            .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
    } catch (err) {
        console.error('[Slideshow] 배경 폴더를 읽지 못했습니다.', err)
    }
    if(files.length === 0){
        return
    }

    const style = document.createElement('style')
    style.textContent = `
        .bg-slide {
            position: fixed;
            inset: 0;
            z-index: -1;
            background-size: cover;
            background-position: center center;
            opacity: 0;
            transform: scale(1.0);
            transition: opacity ${SLIDESHOW_FADE_MS}ms ease-in-out;
            pointer-events: none;
            will-change: opacity, transform;
        }
        .bg-slide.show {
            opacity: 1;
            transform: scale(1.08);
            transition: opacity ${SLIDESHOW_FADE_MS}ms ease-in-out,
                        transform ${SLIDESHOW_INTERVAL_MS + SLIDESHOW_FADE_MS}ms linear;
        }
    `
    document.head.appendChild(style)

    const urls = files.map(f => `url('assets/images/backgrounds/${encodeURIComponent(f)}')`)

    // 미리 불러와서 바뀔 때 깜빡이지 않게 합니다.
    files.forEach(f => { const img = new Image(); img.src = `assets/images/backgrounds/${encodeURIComponent(f)}` })

    const layers = [document.createElement('div'), document.createElement('div')]
    layers.forEach(l => {
        l.className = 'bg-slide'
        document.body.insertBefore(l, document.body.firstChild)
    })

    let index = Math.floor(Math.random() * urls.length)
    let front = 0

    const showNext = () => {
        const next = layers[front]
        const prev = layers[1 - front]
        next.style.transition = 'none'
        next.style.transform = ''
        next.classList.remove('show')
        next.style.backgroundImage = urls[index]
        void next.offsetWidth // 확대 애니메이션을 처음부터 다시 시작
        next.style.transition = ''
        next.classList.add('show')
        // 사라지는 그림은 확대된 크기 그대로 두고 흐려지기만 하게 합니다.
        prev.style.transform = getComputedStyle(prev).transform
        prev.classList.remove('show')
        front = 1 - front
        index = (index + 1) % urls.length
    }

    showNext()
    document.body.style.backgroundImage = 'none'
    if(urls.length > 1){
        setInterval(showNext, SLIDESHOW_INTERVAL_MS)
    }
}
