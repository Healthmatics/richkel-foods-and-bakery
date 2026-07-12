function initializePaystack(email, amount, onSuccess, onClose) {
    var handler = PaystackPop.setup({
        key: document.querySelector('meta[name="paystack-key"]').content,
        email: email,
        amount: amount * 100,
        currency: 'NGN',
        ref: 'RKF' + Date.now(),
        metadata: {
            custom_fields: []
        },
        callback: function(response) {
            if (onSuccess) onSuccess(response);
        },
        onclose: function() {
            if (onClose) onClose();
        }
    });
    handler.openIframe();
}

function processPayment(email, amount, paymentRef) {
    if (typeof PaystackPop !== 'undefined') {
        initializePaystack(email, amount, function(response) {
            window.location.href = 'payment_callback.php?reference=' + response.reference;
        }, function() {
            showToast('Payment cancelled', 'error');
        });
    } else {
        // Fallback: redirect with reference
        window.location.href = 'payment_callback.php?reference=' + paymentRef;
    }
}
