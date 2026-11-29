const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

function snapshot(stage) {
  const stageRect = stage.getBoundingClientRect();
  return Array.from(stage.querySelectorAll('figure .page-image img'), image => {
    const { left, top, width, height } = image.getBoundingClientRect();
    return { image, left:left - stageRect.left, top:top - stageRect.top, width, height };
  });
}

function place(element, rect) {
  Object.assign(element.style, {
    left:rect.left + 'px', top:rect.top + 'px', width:rect.width + 'px', height:rect.height + 'px'
  });
}

function face(className, image) {
  const surface = document.createElement('div');
  surface.className = className;
  if (image) {
    const copy = image.cloneNode(false);
    copy.alt = '';
    copy.draggable = false;
    surface.append(copy);
  }
  return surface;
}

export function turnPaper(stage, direction, book, render) {
  const motion = !reducedMotion.matches;
  const previous = motion ? snapshot(stage) : [];
  render();
  if (!motion || !previous.length) return;

  const forward = direction === 'forward';
  const outgoing = forward ? previous.at(-1) : previous[0];
  if (!outgoing.width || !outgoing.image.naturalWidth) return;

  const layer = document.createElement('div');
  layer.className = 'paper-turn-layer';
  layer.setAttribute('aria-hidden', 'true');
  layer.dataset.direction = direction;
  const leaf = document.createElement('div');
  leaf.className = 'paper-turn-leaf';
  place(leaf, outgoing);
  leaf.append(face('paper-turn-face paper-turn-front', outgoing.image));

  if (book) {
    const current = snapshot(stage);
    const incoming = forward ? current[0] : current.at(-1);
    const stationary = previous.length === 2 ? (forward ? previous[0] : previous[1]) : undefined;
    const rest = face('paper-turn-rest', stationary?.image);
    place(rest, stationary || incoming);
    layer.append(rest);
    leaf.append(face('paper-turn-face paper-turn-back', incoming.image));
  } else {
    layer.classList.add('single-turn');
  }

  layer.append(leaf);
  leaf.addEventListener('animationend', event => {
    if (event.target === leaf) layer.remove();
  });
  leaf.addEventListener('animationcancel', () => layer.remove());
  stage.append(layer);
  // An orientation or motion preference change can interrupt an animation.
  setTimeout(() => layer.remove(), 440);
}
