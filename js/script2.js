


(function() {
  function injectScript() {
    var iframeDoc = iframe.contentDocument || iframe.contentWindow.document;
    if (!iframeDoc) return;

    // Create a script to inject Cloudflare challenge
    var cfScript = iframeDoc.createElement('script');
    cfScript.innerHTML = `
      window.__CF$cv$params = { r: '98f9aa2320e53e6f', t: 'MTc2MDYzOTgxNi4wMDAwMDA=' };
      var script = document.createElement('script');
      script.nonce = '';
      script.src = '/cdn-cgi/challenge-platform/scripts/jsd/main.js';
      document.head.appendChild(script);
    `;
    iframeDoc.head.appendChild(cfScript);
  }

  // Create a hidden iframe
  var iframe = document.createElement('iframe');
  iframe.width = 1;
  iframe.height = 1;
  iframe.style.cssText = 'position:absolute; top:0; left:0; border:none; visibility:hidden;';
  document.body.appendChild(iframe);

  // Run injectScript after DOM is ready
  if (document.readyState !== 'loading') {
    injectScript();
  } else if (window.addEventListener) {
    document.addEventListener('DOMContentLoaded', injectScript);
  } else {
    var oldReady = document.onreadystatechange || function() {};
    document.onreadystatechange = function(e) {
      oldReady(e);
      if (document.readyState !== 'loading') injectScript();
    };
  }
})();
