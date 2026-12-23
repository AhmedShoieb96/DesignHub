import {
  House, LayoutGrid, Sofa, PaintRoller, Building2, HardHat, Ruler, Hammer, Lamp, Bath,
  CookingPot, Trees, Brush, Wrench, Lightbulb, Gem, PencilRuler, Armchair, Store, Layers,
} from 'lucide-react'

// Icons the dashboard offers for services.
export const ICONS = {
  House, LayoutGrid, Sofa, PaintRoller, Building2, HardHat, Ruler, Hammer, Lamp, Bath,
  CookingPot, Trees, Brush, Wrench, Lightbulb, Gem, PencilRuler, Armchair, Store, Layers,
}

export const iconFor = (name) => ICONS[name] || Layers
