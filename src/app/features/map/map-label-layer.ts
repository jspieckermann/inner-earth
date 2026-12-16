import type { Feature, Point } from 'geojson';
import { Language } from '../../core/i18n/i18n.service';
import { LngLat, MapMarkerHandle, WorldMapInstance } from './map-factory';
import { LabelProperties, LayerDataFile } from './map-layer-catalog';

interface Label {
  readonly properties: LabelProperties;
  readonly text: HTMLElement;
  readonly handle: MapMarkerHandle;
}

/**
 * Plattennamen als DOM-Elemente über dem Canvas (der Kartenstil hat keine Schriften). Sie sind reine Dekoration:
 * `aria-hidden`, ohne Fokus und ohne Klicks (die Vulkan-Marker darunter bleiben bedienbar), liegen unter den
 * Vulkan-Markern (globales CSS `.map-label`) und verschwinden auf der Rückseite des Globus. Elemente gibt es nur,
 * solange die Ebene eingeschaltet ist.
 */
export class MapLabelLayer {
  private labels: Label[] | null = null;
  private language: Language;

  constructor(
    private readonly map: WorldMapInstance,
    private readonly doc: Document,
    private readonly data: LayerDataFile,
    language: Language,
  ) {
    this.language = language;
  }

  setVisible(visible: boolean): void {
    if (visible && !this.labels) {
      this.labels = this.data.plates.features.map((f) => this.create(f));
    } else if (!visible && this.labels) {
      this.labels.forEach((label) => label.handle.remove());
      this.labels = null;
    }
  }

  setLanguage(language: Language): void {
    this.language = language;
    for (const label of this.labels ?? []) label.text.textContent = label.properties[language];
  }

  destroy(): void {
    this.setVisible(false);
  }

  private create(feature: Feature<Point, LabelProperties>): Label {
    const element = this.doc.createElement('div');
    element.className = 'map-label map-label-plates';
    element.setAttribute('aria-hidden', 'true');
    element.dataset['label'] = feature.properties.id;
    const text = element.appendChild(this.doc.createElement('span'));
    text.className = 'map-label-text';
    text.textContent = feature.properties[this.language];
    const [lng, lat] = feature.geometry.coordinates;
    const handle = this.map.addMarker([lng, lat] as LngLat, element);
    return { properties: feature.properties, text, handle };
  }
}
