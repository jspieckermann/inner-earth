import { ApplicationRef, ComponentRef, createComponent, DOCUMENT, EnvironmentInjector } from '@angular/core';
import { Volcano } from '../../core/volcanoes/volcano';
import { MapMarkerHandle, WorldMapInstance } from './map-factory';
import { VolcanoMarker } from './volcano-marker';

export interface VolcanoMarkerEvents {
  select(volcano: Volcano): void;
  focus(volcano: Volcano, handle: MapMarkerHandle): void;
}

interface MarkerEntry {
  ref: ComponentRef<VolcanoMarker>;
  handle: MapMarkerHandle;
}

/** Legt je Vulkan einen Marker (Angular-Komponente als MapLibre-Marker) auf die Karte und räumt ihn wieder ab. */
export class VolcanoMarkerLayer {
  private readonly entries = new Map<string, MarkerEntry>();

  private readonly appRef: ApplicationRef;

  constructor(
    injector: EnvironmentInjector,
    map: WorldMapInstance,
    volcanoes: readonly Volcano[],
    events: VolcanoMarkerEvents,
  ) {
    this.appRef = injector.get(ApplicationRef);
    const doc = injector.get(DOCUMENT);
    // Scheitert ein Marker, werden die schon angelegten wieder entfernt, damit nichts an der Anwendung hängen bleibt.
    try {
      for (const volcano of volcanoes) {
        const host = doc.createElement('div');
        const ref = createComponent(VolcanoMarker, { environmentInjector: injector, hostElement: host });
        this.appRef.attachView(ref.hostView);
        try {
          ref.setInput('volcano', volcano);
          ref.changeDetectorRef.detectChanges();
          const handle = map.addMarker(volcano.coordinates, host);
          ref.instance.selected.subscribe(() => events.select(volcano));
          ref.instance.focused.subscribe(() => events.focus(volcano, handle));
          this.entries.set(volcano.id, { ref, handle });
        } catch (error) {
          this.appRef.detachView(ref.hostView);
          ref.destroy();
          throw error;
        }
      }
    } catch (error) {
      this.destroy();
      throw error;
    }
  }

  /** Die Schaltfläche des Markers, z. B. um nach dem Schließen der Vorschau den Fokus zurückzugeben. */
  button(id: string): HTMLButtonElement | null {
    return this.entries.get(id)?.ref.location.nativeElement.querySelector('button') ?? null;
  }

  destroy(): void {
    for (const { ref, handle } of this.entries.values()) {
      handle.remove();
      this.appRef.detachView(ref.hostView);
      ref.destroy();
    }
    this.entries.clear();
  }
}
