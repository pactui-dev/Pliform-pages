// Before the page is drawn: play it as a film, unless the person wants less motion or the screen is too low for it.
if (!matchMedia("(prefers-reduced-motion: reduce), (max-height: 479px)").matches) document.documentElement.classList.add("play");
