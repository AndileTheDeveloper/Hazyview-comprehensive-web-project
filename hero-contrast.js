(() => {
  const hero = document.querySelector(".page-hero[data-contrast-theme]");

  if (!hero) {
    return;
  }

  const backgroundImage = window.getComputedStyle(hero).backgroundImage;
  const imageMatch = backgroundImage.match(/url\((["']?)(.*?)\1\)/);

  if (!imageMatch) {
    console.error("Could not find a background image for adaptive hero text contrast.");
    return;
  }

  const image = new Image();

  image.addEventListener("load", () => {
    const canvas = document.createElement("canvas");
    const sampleSize = 32;
    canvas.width = sampleSize;
    canvas.height = sampleSize;

    const context = canvas.getContext("2d", { willReadFrequently: true });

    if (!context) {
      console.error("Could not create a canvas to calculate hero text contrast.");
      return;
    }

    try {
      context.drawImage(image, 0, 0, sampleSize, sampleSize);
      const pixels = context.getImageData(0, 0, sampleSize, sampleSize).data;
      const sampleWidth = Math.floor(sampleSize * 0.7);
      const overlayColor = [8, 35, 58];
      let totalLuminance = 0;
      let pixelCount = 0;

      for (let y = 0; y < sampleSize; y += 1) {
        for (let x = 0; x < sampleWidth; x += 1) {
          const offset = (y * sampleSize + x) * 4;
          const position = x / (sampleSize - 1);
          const overlayOpacity =
            position <= 0.48
              ? 0.78 + (0.58 - 0.78) * (position / 0.48)
              : 0.58 + (0.16 - 0.58) * ((position - 0.48) / 0.52);
          const channels = [pixels[offset], pixels[offset + 1], pixels[offset + 2]]
            .map((value, index) =>
              (value * (1 - overlayOpacity) + overlayColor[index] * overlayOpacity) / 255,
            )
            .map((value) =>
              value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4,
            );

          totalLuminance +=
            channels[0] * 0.2126 + channels[1] * 0.7152 + channels[2] * 0.0722;
          pixelCount += 1;
        }
      }

      const averageLuminance = totalLuminance / pixelCount;
      hero.dataset.contrastTheme = averageLuminance >= 0.42 ? "light" : "dark";
    } catch (error) {
      console.error("Could not sample the hero background for text contrast.", error);
    }
  });

  image.addEventListener("error", () => {
    console.error("Could not load the hero background image for text contrast.");
  });

  image.src = new URL(imageMatch[2], document.baseURI).href;
})();
