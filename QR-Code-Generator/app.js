/**
 * QR Code Generator - Main Application
 * A professional frontend for generating QR codes
 */

document.addEventListener('DOMContentLoaded', function() {
    // DOM Elements
    var urlInput = document.getElementById('url-input');
    var generateBtn = document.getElementById('generate-btn');
    var clearBtn = document.getElementById('clear-btn');
    var qrResult = document.getElementById('qr-result');
    var qrCodeContainer = document.getElementById('qr-code');
    var downloadBtn = document.getElementById('download-btn');
    var copyBtn = document.getElementById('copy-btn');
    var generatedUrl = document.getElementById('generated-url');
    var errorMessage = document.getElementById('error-message');

    // Store the current QR code instance
    var qrCodeInstance = null;
    var currentUrl = '';

    /**
     * Validate URL format
     */
    function isValidUrl(url) {
        if (!url || url.trim() === '') {
            return false;
        }
        try {
            // Add https:// if no protocol is specified
            var urlToTest = url.match(/^https?:\/\//) ? url : 'https://' + url;
            new URL(urlToTest);
            return true;
        } catch (e) {
            return false;
        }
    }

    /**
     * Format URL with protocol if missing
     */
    function formatUrl(url) {
        if (!url.match(/^https?:\/\//)) {
            return 'https://' + url;
        }
        return url;
    }

    /**
     * Generate QR Code
     */
    function generateQRCode(url) {
        // Clear previous QR code
        qrCodeContainer.innerHTML = '';
        
        // Format and store the URL
        currentUrl = formatUrl(url);

        // Create new QR code using qrcodejs library
        try {
            qrCodeInstance = new QRCode(qrCodeContainer, {
                text: currentUrl,
                width: 200,
                height: 200,
                colorDark: '#000000',
                colorLight: '#ffffff',
                correctLevel: QRCode.CorrectLevel.H
            });

            // Update UI
            generatedUrl.textContent = currentUrl;
            qrResult.classList.remove('hidden');
            errorMessage.classList.add('hidden');

            // Scroll to result after a small delay to ensure QR is rendered
            setTimeout(function() {
                qrResult.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }, 100);

        } catch (error) {
            console.error('QR Code generation error:', error);
            showError();
        }
    }

    /**
     * Show error message
     */
    function showError() {
        errorMessage.classList.remove('hidden');
        qrResult.classList.add('hidden');
        
        // Add shake animation
        errorMessage.style.animation = 'none';
        errorMessage.offsetHeight; // Trigger reflow
        errorMessage.style.animation = 'shake 0.5s ease';
    }

    /**
     * Hide error message
     */
    function hideError() {
        errorMessage.classList.add('hidden');
    }

    /**
     * Download QR code as PNG
     */
    function downloadQRCode() {
        var canvas = qrCodeContainer.querySelector('canvas');
        var img = qrCodeContainer.querySelector('img');
        
        if (canvas) {
            // Create a higher resolution canvas for download
            var downloadCanvas = document.createElement('canvas');
            var ctx = downloadCanvas.getContext('2d');
            var scale = 4;
            downloadCanvas.width = 200 * scale;
            downloadCanvas.height = 200 * scale;
            
            // Draw white background
            ctx.fillStyle = '#ffffff';
            ctx.fillRect(0, 0, downloadCanvas.width, downloadCanvas.height);
            
            // Draw scaled QR code
            ctx.drawImage(canvas, 0, 0, downloadCanvas.width, downloadCanvas.height);
            
            // Create download link
            var link = document.createElement('a');
            link.download = 'qrcode-' + Date.now() + '.png';
            link.href = downloadCanvas.toDataURL('image/png');
            link.click();

            showToast('QR Code downloaded successfully!');
        } else if (img) {
            // Fallback for img element
            var link = document.createElement('a');
            link.download = 'qrcode-' + Date.now() + '.png';
            link.href = img.src;
            link.click();

            showToast('QR Code downloaded successfully!');
        } else {
            showToast('Please generate a QR code first');
        }
    }

    /**
     * Copy QR code to clipboard
     */
    function copyToClipboard() {
        var canvas = qrCodeContainer.querySelector('canvas');
        
        if (canvas) {
            canvas.toBlob(function(blob) {
                if (blob && navigator.clipboard && navigator.clipboard.write) {
                    navigator.clipboard.write([
                        new ClipboardItem({ 'image/png': blob })
                    ]).then(function() {
                        updateCopyButtonSuccess();
                        showToast('QR Code copied to clipboard!');
                    }).catch(function(err) {
                        console.error('Failed to copy:', err);
                        copyUrlFallback();
                    });
                } else {
                    copyUrlFallback();
                }
            }, 'image/png');
        } else {
            copyUrlFallback();
        }
    }

    /**
     * Fallback: copy URL to clipboard
     */
    function copyUrlFallback() {
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(currentUrl).then(function() {
                showToast('URL copied to clipboard!');
                updateCopyButtonSuccess();
            }).catch(function() {
                showToast('Failed to copy. Please try downloading instead.');
            });
        } else {
            // Final fallback for older browsers
            var textArea = document.createElement('textarea');
            textArea.value = currentUrl;
            document.body.appendChild(textArea);
            textArea.select();
            try {
                document.execCommand('copy');
                showToast('URL copied to clipboard!');
                updateCopyButtonSuccess();
            } catch (err) {
                showToast('Failed to copy. Please try downloading instead.');
            }
            document.body.removeChild(textArea);
        }
    }

    /**
     * Update copy button to show success state
     */
    function updateCopyButtonSuccess() {
        copyBtn.classList.add('copied');
        var originalHTML = copyBtn.innerHTML;
        copyBtn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg> Copied!';
        
        setTimeout(function() {
            copyBtn.classList.remove('copied');
            copyBtn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg> Copy to Clipboard';
        }, 2000);
    }

    /**
     * Show toast notification
     */
    function showToast(message) {
        // Remove existing toast if any
        var existingToast = document.querySelector('.toast');
        if (existingToast) {
            existingToast.remove();
        }

        // Create toast element
        var toast = document.createElement('div');
        toast.className = 'toast success';
        toast.textContent = message;
        document.body.appendChild(toast);

        // Show toast
        requestAnimationFrame(function() {
            toast.classList.add('show');
        });

        // Hide and remove toast after delay
        setTimeout(function() {
            toast.classList.remove('show');
            setTimeout(function() {
                if (toast.parentNode) {
                    toast.remove();
                }
            }, 300);
        }, 3000);
    }

    /**
     * Handle generate button click
     */
    function handleGenerate() {
        var url = urlInput.value.trim();

        if (!url) {
            showError();
            urlInput.focus();
            return;
        }

        if (!isValidUrl(url)) {
            showError();
            return;
        }

        hideError();
        generateQRCode(url);
    }

    /**
     * Handle input clear
     */
    function handleClear() {
        urlInput.value = '';
        urlInput.focus();
        hideError();
        qrResult.classList.add('hidden');
        qrCodeContainer.innerHTML = '';
        qrCodeInstance = null;
        currentUrl = '';
    }

    // Event Listeners
    generateBtn.addEventListener('click', handleGenerate);

    urlInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            handleGenerate();
        }
    });

    urlInput.addEventListener('input', function() {
        hideError();
    });

    clearBtn.addEventListener('click', handleClear);

    downloadBtn.addEventListener('click', downloadQRCode);

    copyBtn.addEventListener('click', copyToClipboard);

    // Focus input on page load
    urlInput.focus();

    // Keyboard shortcuts
    document.addEventListener('keydown', function(e) {
        // Ctrl/Cmd + Enter to generate
        if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
            handleGenerate();
        }
        // Escape to clear
        if (e.key === 'Escape' && document.activeElement === urlInput) {
            handleClear();
        }
    });

    console.log('QR Code Generator initialized');
});
