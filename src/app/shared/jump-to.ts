/** Setzt den Fokus auf das Element mit dieser Kennung und holt es an den Anfang des sichtbaren Bereichs. */
export function jumpTo(within: HTMLElement, id: string): void {
  const target = within.ownerDocument.getElementById(id);
  if (!target || !within.contains(target)) return;
  target.focus({ preventScroll: true });
  target.scrollIntoView({ block: 'start' });
}
