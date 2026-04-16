const themeSwitcher = document.getElementById('theme-switcher');
const langSwitcher = document.getElementById('lang-switcher');
const fileInput = document.getElementById('qr-input-file');
const resultText = document.getElementById('result-text');
const copyBtn = document.getElementById('copy-trigger');
const dropZone = document.getElementById('canvas-wrapper');

let currentLang = 'vi';

const i18nData = {
    vi: {
        title: 'Trình đọc QR',
        uploadBtn: 'Chọn hoặc kéo thả ảnh vào đây',
        resultLabel: 'Kết quả:',
        resultPlaceholder: 'Nội dung sẽ hiện ở đây...',
        copyBtn: 'Sao chép nội dung',
        scanning: 'Đang quét...',
        alertError: 'Không tìm thấy mã QR hợp lệ.',
        alertSuccess: 'Đã sao chép nội dung!',
        flag: '🇻🇳'
    },
    en: {
        title: 'QR Reader',
        uploadBtn: 'Choose or drag & drop image',
        resultLabel: 'Result:',
        resultPlaceholder: 'Content will appear here...',
        copyBtn: 'Copy Content',
        scanning: 'Scanning...',
        alertError: 'No valid QR code found.',
        alertSuccess: 'Content copied!',
        flag: '🇺🇸'
    }
};

const html5QrCode = new Html5Qrcode("reader");

function updateLanguage() {
    const data = i18nData[currentLang];
    document.querySelectorAll('[data-i18n]').forEach(el => {
        el.textContent = data[el.getAttribute('data-i18n')];
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        el.placeholder = data[el.getAttribute('data-i18n-placeholder')];
    });
    langSwitcher.textContent = data.flag;
}


function processQR(file) {
    if (!file || !file.type.startsWith('image/')) return;

    resultText.value = i18nData[currentLang].scanning;
    copyBtn.classList.add('hidden-btn');

    html5QrCode.scanFile(file, true)
        .then(decodedText => {
            resultText.value = decodedText;
            copyBtn.classList.remove('hidden-btn');
        })
        .catch(err => {
            resultText.value = i18nData[currentLang].alertError;
            copyBtn.classList.add('hidden-btn');
        });
}


fileInput.addEventListener('change', e => {
    processQR(e.target.files[0]);
});


['dragenter', 'dragover', 'dragleave', 'drop'].forEach(name => {
    dropZone.addEventListener(name, e => {
        e.preventDefault();
        e.stopPropagation();
    });
});

dropZone.addEventListener('dragover', () => dropZone.classList.add('dragover'));
dropZone.addEventListener('dragleave', () => dropZone.classList.remove('dragover'));
dropZone.addEventListener('drop', e => {
    dropZone.classList.remove('dragover');
    processQR(e.dataTransfer.files[0]);
});


copyBtn.addEventListener('click', () => {
    navigator.clipboard.writeText(resultText.value).then(() => {
        const originalText = copyBtn.textContent;
        copyBtn.textContent = i18nData[currentLang].alertSuccess;
        setTimeout(() => copyBtn.textContent = originalText, 2000);
    });
});


langSwitcher.addEventListener('click', () => {
    currentLang = (currentLang === 'vi') ? 'en' : 'vi';
    updateLanguage();
});

themeSwitcher.addEventListener('click', () => {
    const isDark = document.body.getAttribute('data-theme') === 'dark';
    document.body.setAttribute('data-theme', isDark ? 'light' : 'dark');
});

updateLanguage();