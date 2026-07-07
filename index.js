$(".symbols").on("mouseover", function () {
  $(this).fadeOut(200).fadeIn(200).fadeOut(200).fadeIn(200);
  wobble(this.id);
});

$(".window").ready(function () {
  $(".window").css("left", "viewport width * 0.5");
  $(".window").css("top", "viewport height * 0.6");
});

$(window).on("load", function () {
  $(".intro").css("opacity", 0).animate({ opacity: 1 }, 1200);
});

$(".about").delay(350).fadeTo(500, 1);
$(".work").delay(450).fadeTo(500, 1);
$(".journal").delay(550).fadeTo(500, 1);
$(".contact").delay(650).fadeTo(500, 1);
$(".experiments").delay(750).fadeTo(500, 1);

let english = true;

setInterval(function () {
  $(".name").fadeOut(250, function () {
    if (english) {
      $(".name")
        .text("ऋद्धि पाल")
        .css("font-family", "Rozha One")
        .css("font-weight", "600")
        .css("font-size", "clamp(26px, 4vw, 55px)");
    } else {
      $(".name")
        .text("Ridhi Pal")
        .css("font-family", "Bodoni Moda")
        .css("font-weight", "600");
    }
    english = !english;

    $(this).fadeIn(250);
  });
}, 5000);

function wobble(el) {
  var object = $("#" + el);
  object.removeClass("wobble");
  void el.offsetWidth;
  object.addClass("wobble");

  setTimeout(() => {
    object.removeClass("wobble");
  }, 600);
}

$(document).ready(function () {
  $(".picture").on("mouseenter", function () {
    $(this).css("transform", "scale(1.15)");
  });

  $(".picture").on("mouseleave", function () {
    $(this).css("transform", "scale(1)");
  });
});

$(document).ready(function () {
  $(".name, .como").on("mouseenter", function () {
    $(this).css("transform", "scale(1.15)");
  });

  $(".name, .como").on("mouseleave", function () {
    $(this).css("transform", "scale(1)");
  });
});

$(document).ready(function () {
  $(".portrait").on("mouseenter", function () {
    // Scales the image to 1.15x original size
    $(this).find("img").attr("src", "images/lpos2.png");
    $(this).css("transform", "scale(1.15)");
  });

  $(".portrait").on("mouseleave", function () {
    // Resets the scale when the mouse leaves
    $(this).find("img").attr("src", "images/lpos1.png");
    $(this).css("transform", "scale(1)");
  });
});

$(document).ready(function () {
  $(".portrait2").on("mouseenter", function () {
    // Scales the image to 1.15x original size
    $(this).find("img").attr("src", "images/possim.png");
    $(this).css("transform", "scale(1.15)");
  });

  $(".portrait2").on("mouseleave", function () {
    // Resets the scale when the mouse leaves
    $(this).find("img").attr("src", "images/pos1.png");
    $(this).css("transform", "scale(1)");
  });
});

$(".about").click(function (e) {
  e.stopPropagation();
  opener("about-window");
});

$(".contact").click(function (e) {
  e.stopPropagation();
  opener("contact-window");
});

$(".work").click(function (e) {
  e.stopPropagation();
  opener("work-window");
});

$(".experiments").click(function (e) {
  e.stopPropagation();
  openerImageViewer("experiments-window");
});

$(".journal").click(function (e) {
  e.stopPropagation();
  opener("journal-window");
});

$(".gallery-content img").click(function (e) {
  e.stopPropagation();
  openerImageViewerTwo("image-viewer");
  var value = $(this).attr("src");
  $(".image-viewer img").attr("src", value);
  var mssg = $(this).attr("data-note");
  $(".image-viewer p").text(mssg);
});
//add favicoon rel icon

let topZ = 1;
let modalOffset = 0;
let dragging = false;
let activeDrag = null;

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function positionWindow(element, preferredLeft, preferredTop) {
  const rect = element.getBoundingClientRect();
  const maxLeft = Math.max(0, window.innerWidth - rect.width);
  const maxTop = Math.max(0, window.innerHeight - rect.height);

  $(element)
    .css("left", clamp(preferredLeft, 0, maxLeft))
    .css("top", clamp(preferredTop, 0, maxTop));
}

function showWindowAt(current, preferredLeft, preferredTop) {
  const element = current[0];

  if (!element) {
    return;
  }

  current
    .stop(true, true)
    .fadeIn(250)
    .css("z-index", topZ)
    .css("transform", "none")
    .css("right", "auto")
    .css("bottom", "auto")
    .css("margin", "0");

  positionWindow(element, preferredLeft, preferredTop);
}

function openerImageViewer(name) {
  topZ++;
  var current = $("." + name);
  showWindowAt(current, window.innerWidth * 0.12, window.innerHeight * 0.2);
}

function openerImageViewerTwo(name) {
  topZ++;
  var current = $("." + name);
  showWindowAt(current, window.innerWidth * 0.4, window.innerHeight * 0.4);
}

function opener(name) {
  topZ++;
  modalOffset++;
  var current = $("." + name);
  var offsetStep = window.innerWidth <= 500 ? 28 : 200;
  var topStep = window.innerWidth <= 500 ? 32 : 80;

  showWindowAt(current, modalOffset * offsetStep, modalOffset * topStep);

  if (modalOffset % 5 == 0) {
    modalOffset = 0;
  }
}

$(".window").on("click", function (e) {
  topZ++;
  e.stopPropagation();
  $(this).css("z-index", topZ);
});

$(".window .titlebar").on("pointerdown", function (e) {
  const event = e.originalEvent;

  if (event.pointerType === "mouse" && event.button !== 0) {
    return;
  }

  const windowEl = $(this).closest(".window")[0];
  const rect = windowEl.getBoundingClientRect();

  topZ++;
  dragging = true;
  activeDrag = {
    element: windowEl,
    pointerId: event.pointerId,
    offsetX: event.clientX - rect.left,
    offsetY: event.clientY - rect.top,
  };

  $(windowEl)
    .css("z-index", topZ)
    .css("transform", "none")
    .css("right", "auto")
    .css("bottom", "auto")
    .css("margin", "0");

  this.setPointerCapture(event.pointerId);
  e.preventDefault();
  e.stopPropagation();
});

$(".window .titlebar").on("pointermove", function (e) {
  const event = e.originalEvent;

  if (!activeDrag || activeDrag.pointerId !== event.pointerId) {
    return;
  }

  positionWindow(
    activeDrag.element,
    event.clientX - activeDrag.offsetX,
    event.clientY - activeDrag.offsetY
  );
  e.preventDefault();
  e.stopPropagation();
});

$(".window .titlebar").on("pointerup pointercancel", function (e) {
  const event = e.originalEvent;

  if (!activeDrag || activeDrag.pointerId !== event.pointerId) {
    return;
  }

  if (this.hasPointerCapture(event.pointerId)) {
    this.releasePointerCapture(event.pointerId);
  }

  activeDrag = null;
  setTimeout(() => (dragging = false), 0);
  e.stopPropagation();
});

$(window).on("resize", function () {
  $(".window:visible").each(function () {
    const rect = this.getBoundingClientRect();
    positionWindow(this, rect.left, rect.top);
  });
});

$("body").click(function () {
  if (!dragging) {
    $(".window").fadeOut(200);
  }
});

$(".gallery-content img").on("mouseover", function () {
  galpicHighlighter(this.className);
});

function galpicHighlighter(name) {
  var current = $("." + name);
  current.attr("src", "gallery images/" + name + ".jpg");
}

var idioms = [
  "do you need a reason to not want to lose - hinata shouyo",
  "we can't waste time worrying about the what if's. —ichigo kurosaki",
  "as long as I live, there are infinite chances! - luffy",
  "when you give up, that's when the game ends - mitsuyoshi anzai",
];

let i = 0;

setInterval(function () {
  $(".thoughts-content").fadeOut(100, function () {
    $(".thoughts-content").text(idioms[i]);
    i++;
    if (i === idioms.length) {
      i = 0;
    }
  });

  $(".thoughts-content").fadeIn(100);
}, 2500);
