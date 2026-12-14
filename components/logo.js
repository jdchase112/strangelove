JavaScript
const obj = document.getElementById('logo');

function initLogo() {
    const svgDoc = obj.contentDocument;
    if (!svgDoc) {
        console.warn('Cannot access SVG document. Make sure you are running on http:// (not file://).');
        return;
    }

    const svg = svgDoc.querySelector('svg');

    svg.addEventListener('mouseenter', () => {
        svgDoc.getAnimations().forEach(a => {
            a.playbackRate = 1;
            a.play();
        });
    });

    svg.addEventListener('mouseleave', () => {
        svgDoc.getAnimations().forEach(a => {
            a.playbackRate = -1;
            a.play();
        });
    });
}

if (obj.contentDocument && obj.contentDocument.querySelector('svg')) {
    initLogo();
} else {
    obj.addEventListener('load', initLogo);
}