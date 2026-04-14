const imageInput = document.getElementById('imageInput');
const topTextInput = document.getElementById('topText');
const bottomTextInput = document.getElementById('bottomText');
const canvas = document.getElementById('memeCanvas');
const ctx = canvas.getContext('2d');
const downloadBtn = document.getElementById('downloadBtn');

let image = new Image();

// Draw Meme Function
function drawMeme() {
    if (!image.src) return;

    canvas.width = image.width;
    canvas.height = image.height;

    ctx.drawImage(image, 0, 0);

    const fontSize = canvas.width / 10;
    ctx.font = `${fontSize}px Impact`;
    ctx.fillStyle = 'white';
    ctx.strokeStyle = 'black';
    ctx.lineWidth = fontSize / 20;
    ctx.textAlign = 'center';

    // Top Text
    ctx.textBaseline = 'top';
    wrapText(topTextInput.value.toUpperCase(), canvas.width / 2, 10, canvas.width - 20, fontSize);

    // Bottom Text
    ctx.textBaseline = 'bottom';
    wrapText(bottomTextInput.value.toUpperCase(), canvas.width / 2, canvas.height - 10, canvas.width - 20, fontSize, true);
}

// Wrap Text Function
function wrapText(text, x, y, maxWidth, lineHeight, isBottom = false) {
    const words = text.split(' ');
    let lines = [];
    let currentLine = '';

    words.forEach(word => {
        const testLine = currentLine + word + ' ';
        const metrics = ctx.measureText(testLine);
        if (metrics.width > maxWidth && currentLine !== '') {
            lines.push(currentLine);
            currentLine = word + ' ';
        } else {
            currentLine = testLine;
        }
    });

    lines.push(currentLine);

    if (isBottom) {
        y -= (lines.length - 1) * lineHeight;
    }

    lines.forEach((line, index) => {
        ctx.strokeText(line.trim(), x, y + index * lineHeight);
        ctx.fillText(line.trim(), x, y + index * lineHeight);
    });
}

// Image Upload
imageInput.addEventListener('change', () => {
    const file = imageInput.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function(e) {
        image.src = e.target.result;
    };
    reader.readAsDataURL(file);
});

image.onload = drawMeme;

// Text Input Events
topTextInput.addEventListener('input', drawMeme);
bottomTextInput.addEventListener('input', drawMeme);

// Download Meme
downloadBtn.addEventListener('click', () => {
    const link = document.createElement('a');
    link.download = 'meme.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
});