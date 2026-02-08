import React, { useState } from 'react';
import { Element, elements, ElementCategory } from '@/data/elements';
import { SavedMolecule } from '@/data/compounds';
import { ElementCard } from './ElementCard';
import { MoleculeCard } from './MoleculeCard';
import { Search, Filter, FlaskConical } from 'lucide-react';
import { Input } from '@/components/ui/input';

interface ElementSidebarProps {
  onDragStart: (e: React.DragEvent, element: Element) => void;
  onMoleculeDragStart: (e: React.DragEvent, molecule: SavedMolecule) => void;
  onElementClick: (element: Element) => void;
  savedMolecules: SavedMolecule[];
  onRemoveSavedMolecule: (id: string) => void;
  onAddMoleculeToWorkspace: (molecule: SavedMolecule) => void;
}

const categoryLabels: Record<ElementCategory, string> = {
  'alkali-metal': 'فلزات قلیایی',
  'alkaline-earth': 'فلزات قلیایی خاکی',
  'transition-metal': 'فلزات واسطه',
  'post-transition': 'فلزات پست‌واسطه',
  'metalloid': 'شبه فلزات',
  'nonmetal': 'نافلزات',
  'halogen': 'هالوژن‌ها',
  'noble-gas': 'گازهای نجیب',
  'lanthanide': 'لانتانیدها',
  'actinide': 'اکتینیدها',
};

type ViewMode = 'elements' | 'molecules';

export const ElementSidebar: React.FC<ElementSidebarProps> = ({
  onDragStart,
  onMoleculeDragStart,
  onElementClick,
  savedMolecules,
  onRemoveSavedMolecule,
  onAddMoleculeToWorkspace,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<ElementCategory | 'all'>('all');
  const [viewMode, setViewMode] = useState<ViewMode>('elements');

  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;

  const filteredElements = elements.filter(el => {
    const matchesSearch =
      el.symbol.toLowerCase().includes(searchQuery.toLowerCase()) ||
      el.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      el.nameFa.includes(searchQuery) ||
      el.atomicNumber.toString().includes(searchQuery);

    const matchesCategory = selectedCategory === 'all' || el.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const filteredMolecules = savedMolecules.filter(mol =>
    mol.formula.toLowerCase().includes(searchQuery.toLowerCase()) ||
    mol.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    mol.nameFa.includes(searchQuery)
  );

  const categories = Object.keys(categoryLabels) as ElementCategory[];

  return (
    <aside className="
      w-full md:w-72
      md:h-full
      bg-sidebar
      border-b md:border-l
      border-sidebar-border
      flex flex-col
    ">
      <div className="p-4 border-b border-sidebar-border">
        <h2 className="text-lg font-bold mb-1">جدول تناوبی</h2>
        <p className="text-xs text-muted-foreground">
          {isMobile ? 'برای افزودن، روی عنصر بزنید' : 'عنصر را بکشید و رها کنید'}
        </p>
      </div>

      <div className="p-3 border-b border-sidebar-border">
        <div className="relative">
          <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4" />
          <Input
            placeholder="جستجو..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="pr-10"
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-3">
        {viewMode === 'elements' ? (
          <div className="grid grid-cols-3 gap-2">
            {filteredElements.map(el => (
              <div
                key={el.atomicNumber}
                draggable={!isMobile}
                onDragStart={e => !isMobile && onDragStart(e, el)}
                onClick={() => isMobile && onElementClick(el)}
              >
                <ElementCard element={el} size="small" />
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-2">
            {filteredMolecules.map(molecule => (
              <MoleculeCard
                key={molecule.id}
                molecule={molecule}
                onDragStart={onMoleculeDragStart}
                onRemove={onRemoveSavedMolecule}
                onAddToWorkspace={onAddMoleculeToWorkspace}
              />
            ))}
          </div>
        )}
      </div>
    </aside>
  );
};

export default ElementSidebar;
