/* Fera's Studio demo watermark. publish-demo:clean leaves this file out for launch. */
(function () {
  var svg = encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="340" height="220"><text x="170" y="110" text-anchor="middle" dominant-baseline="middle" transform="rotate(-28 170 110)" font-family="Arial, sans-serif" font-size="20" font-weight="700" letter-spacing="2" fill="rgb(18,18,18)">FERA\'S STUDIO · DEMO</text></svg>');
  var d = document.createElement('div');
  d.setAttribute('aria-hidden', 'true');
  d.style.cssText = 'position:fixed;inset:0;z-index:9999;pointer-events:none;opacity:.08;background-image:url("data:image/svg+xml,' + svg + '");background-repeat:repeat';
  document.body.appendChild(d);
})();
