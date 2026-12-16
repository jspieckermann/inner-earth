import { ComponentFixture, TestBed } from '@angular/core/testing';
import { I18nService } from '../../core/i18n/i18n.service';
import { sizeStep, VolcanoCluster } from './volcano-cluster';

describe('VolcanoCluster', () => {
  beforeEach(() => localStorage.clear());

  async function render(inputs: { count: number; active: number; famous?: { de: string; en: string } | null; spread?: boolean }) {
    const fixture: ComponentFixture<VolcanoCluster> = TestBed.createComponent(VolcanoCluster);
    fixture.componentRef.setInput('count', inputs.count);
    fixture.componentRef.setInput('active', inputs.active);
    if (inputs.famous !== undefined) fixture.componentRef.setInput('famous', inputs.famous);
    if (inputs.spread !== undefined) fixture.componentRef.setInput('spread', inputs.spread);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    return { fixture, el, button: el.querySelector('button')! };
  }

  it('grows in four steps with the number of volcanoes', () => {
    expect([2, 10, 11, 50, 51, 200, 201, 1000].map(sizeStep)).toEqual([0, 0, 1, 1, 2, 2, 3, 3]);
  });

  it('shows the count and a red ring only when an active volcano is in the group', async () => {
    const withActive = await render({ count: 1234, active: 18 });
    expect(withActive.button.textContent?.trim()).toBe('1.234');
    expect(withActive.button.classList).toContain('has-active');
    expect(withActive.button.style.getPropertyValue('--d')).toBe('58px');
    const without = await render({ count: 8, active: 0 });
    expect(without.button.classList).not.toContain('has-active');
    expect(without.button.style.getPropertyValue('--d')).toBe('30px');
  });

  it('has an accessible name with count, active volcanoes and the action, in both languages', async () => {
    const { fixture, button } = await render({ count: 127, active: 18 });
    expect(button.getAttribute('aria-label')).toBe('Gruppe mit 127 Vulkanen, davon 18 aktiv. Hineinzoomen');
    TestBed.inject(I18nService).setLanguage('en');
    await fixture.whenStable();
    expect(button.getAttribute('aria-label')).toBe('Group of 127 volcanoes, 18 of them active. Zoom in');
    const none = await render({ count: 3, active: 0, spread: true });
    expect(none.button.getAttribute('aria-label')).toBe(
      'Group of 3 volcanoes at almost the same spot, none of them active. Spread out',
    );
  });

  it('shows a preview on hover and focus that names the best known volcano and closes with Escape', async () => {
    const { fixture, el, button } = await render({ count: 127, active: 18, famous: { de: 'Krakatau', en: 'Krakatoa' } });
    expect(el.querySelector('.tooltip')).toBeNull();
    el.dispatchEvent(new MouseEvent('mouseenter'));
    await fixture.whenStable();
    const tooltip = el.querySelector('.tooltip')!;
    expect(tooltip.getAttribute('aria-hidden')).toBe('true');
    expect(tooltip.textContent).toContain('127 Vulkane');
    expect(tooltip.textContent).toContain('davon 18 aktiv · bekanntester: Krakatau');
    el.dispatchEvent(new MouseEvent('mouseleave'));
    await fixture.whenStable();
    expect(el.querySelector('.tooltip')).toBeNull();

    button.focus();
    await fixture.whenStable();
    expect(el.querySelector('.tooltip')).not.toBeNull();
    const escape = new KeyboardEvent('keydown', { key: 'Escape', bubbles: true });
    const parentListener = vi.fn();
    document.addEventListener('keydown', parentListener);
    button.dispatchEvent(escape);
    document.removeEventListener('keydown', parentListener);
    await fixture.whenStable();
    expect(el.querySelector('.tooltip')).toBeNull();
    expect(parentListener).not.toHaveBeenCalled();
    expect(document.activeElement).toBe(button);
  });

  it('leaves out the best known volcano when the group has none', async () => {
    const { fixture, el } = await render({ count: 5, active: 0 });
    el.dispatchEvent(new MouseEvent('mouseenter'));
    await fixture.whenStable();
    expect(el.querySelector('.tooltip')?.textContent).not.toContain('bekanntester');
    expect(el.querySelector('.tooltip')?.textContent).toContain('keiner davon aktiv');
  });

  it('reports activation and whether it came from the keyboard', async () => {
    const { fixture, button } = await render({ count: 5, active: 1 });
    const activated = vi.fn();
    fixture.componentInstance.activated.subscribe(activated);
    button.dispatchEvent(new MouseEvent('click', { detail: 1 }));
    button.dispatchEvent(new MouseEvent('click', { detail: 0 }));
    expect(activated).toHaveBeenNthCalledWith(1, { viaKeyboard: false });
    expect(activated).toHaveBeenNthCalledWith(2, { viaKeyboard: true });
  });

  it('shows the preview on a long press without zooming in', async () => {
    const { fixture, el, button } = await render({ count: 5, active: 1 });
    vi.useFakeTimers();
    try {
      const activated = vi.fn();
      fixture.componentInstance.activated.subscribe(activated);
      button.dispatchEvent(new PointerEvent('pointerdown', { pointerType: 'touch' }));
      vi.advanceTimersByTime(600);
      button.dispatchEvent(new PointerEvent('pointerup', { pointerType: 'touch' }));
      button.dispatchEvent(new MouseEvent('click', { detail: 1 }));
      fixture.detectChanges();
      expect(el.querySelector('.tooltip')).not.toBeNull();
      expect(activated).not.toHaveBeenCalled();
      // Ein kurzes Tippen danach zoomt wie gewohnt.
      button.dispatchEvent(new PointerEvent('pointerdown', { pointerType: 'touch' }));
      button.dispatchEvent(new PointerEvent('pointerup', { pointerType: 'touch' }));
      button.dispatchEvent(new MouseEvent('click', { detail: 1 }));
      expect(activated).toHaveBeenCalledTimes(1);
    } finally {
      vi.useRealTimers();
    }
  });
});
