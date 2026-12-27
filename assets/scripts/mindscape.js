/* Animated clouds over the header landscape. */
(function () {
  var imageNames = ["background", "mountain", "cloud01", "cloud02", "cloud03", "cloud04", "cloud05"];
  var images = {};
  var canvas;
  var context;
  var header;
  var width = 0;
  var height = 0;
  var cloudCount = 30;
  var started = false;

  function resizeCanvas() {
    width = header.clientWidth;
    height = header.clientHeight;
    if (!width || !height) return;
    canvas.width = width;
    canvas.height = height;
    draw();
  }

  function draw() {
    if (!context || !images.background || !images.mountain) return;

    var time = Date.now() / 3000;
    context.clearRect(0, 0, width, height);
    context.globalAlpha = 1;
    context.drawImage(images.background, 0, 0, width, height);

    var span = 500;
    for (var i = 1; i <= cloudCount; i++) {
      var offset = i * (span / cloudCount);
      var seed = Math.floor((time + offset) / (span + i - 1));
      var life = ((time + offset) / (span + i - 1)) - seed;
      var distance = i / 2 + (seed % 10) / 100;
      var cloud = images["cloud0" + ((seed % 5) + 1)];
      if (!cloud) continue;

      var scale = 1 / Math.max(distance, 0.5);
      var x = width - (life * (width + cloud.width * scale * 8));
      var y = height * 0.95 - height / distance;
      context.drawImage(cloud, x, y, cloud.width * scale, cloud.height * scale);
    }

    context.drawImage(images.mountain, 0, height - images.mountain.height + 5);
  }

  function start() {
    if (started || !canvas || !canvas.getContext) return;
    context = canvas.getContext("2d");
    if (!context) return;
    started = true;
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);
    window.setInterval(draw, 50);
  }

  function loadImages() {
    var remaining = imageNames.length;
    var imageRoot = canvas.getAttribute("data-image-root").replace(/\/$/, "");

    imageNames.forEach(function (name) {
      var image = new Image();
      image.onload = function () {
        images[name] = image;
        remaining -= 1;
        if (remaining === 0) start();
      };
      image.onerror = function () {
        remaining -= 1;
        if (remaining === 0) start();
      };
      image.src = imageRoot + "/" + name + ".png";
    });
  }

  function init() {
    canvas = document.getElementById("animation");
    header = document.getElementById("header");
    if (!canvas || !header) return;
    loadImages();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
}());
