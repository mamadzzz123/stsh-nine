import React, { useState } from 'react';
import { Element } from '@/data/elements';
import { SavedMolecule } from '@/data/compounds';
import { ElementSidebar } from '@/components/ElementSidebar';
import { Workspace } from '@/components/Workspace';
import { ElementDetailModal } from '@/components/ElementDetailModal';
import { Helmet } from 'react-helmet-async';
import { toast } from 'sonner';

const Index: React.FC = () => {
  const [workspaceElements, setWorkspaceElements] = useState<Element[]>([]);
  const [isDragOver, setIsDragOver] = useState(false);
  const [selectedElement, setSelectedElement] = useState<Element | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [savedMolecules, setSavedMolecules] = useState<SavedMolecule[]>([]);

  const handleDragStart = (e: React.DragEvent, element: Element) => {
    e.dataTransfer.setData('element', JSON.stringify(element));
    e.dataTransfer.setData('type', 'element');
    e.dataTransfer.effectAllowed = 'copy';
  };

  const handleMoleculeDragStart = (e: React.DragEvent, molecule: SavedMolecule) => {
    e.dataTransfer.setData('molecule', JSON.stringify(molecule));
    e.dataTransfer.setData('type', 'molecule');
    e.dataTransfer.effectAllowed = 'copy';
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  // 📱 در موبایل با کلیک، عنصر مستقیم به Workspace اضافه می‌شود
  const handleElementClick = (element: Element) => {
    if (window.innerWidth < 768) {
      setWorkspaceElements(prev => [...prev, element]);
      toast.success(`${element.nameFa} اضافه شد`);
      return;
    }
    setSelectedElement(element);
    setIsModalOpen(true);
  };

  const handleSaveMolecule = (molecule: SavedMolecule) => {
    setSavedMolecules(prev => [...prev, molecule]);
  };

  const handleRemoveSavedMolecule = (id: string) => {
    setSavedMolecules(prev => prev.filter(m => m.id !== id));
    toast.info('مولکول حذف شد');
  };

  const handleAddMoleculeToWorkspace = (molecule: SavedMolecule) => {
    setWorkspaceElements(prev => [...prev, ...molecule.elements]);
    toast.success(`${molecule.nameFa} به فضای کار اضافه شد`);
  };

  return (
    <>
      <Helmet>
        <title>آزمایشگاه شیمی - شبیه‌ساز پیوند شیمیایی</title>
        <meta name="description" content="شبیه‌ساز تعاملی پیوندهای شیمیایی با جدول تناوبی کامل." />
      </Helmet>

      <div className="h-screen flex flex-col md:flex-row-reverse overflow-hidden bg-background" dir="rtl">
        
        {/* ✍️ امضای بسیار ریز */}
        <div className="text-[9px] text-muted-foreground text-center py-1">
          ساخته شده توسط محمدامین ظاهری
        </div>

        <ElementSidebar 
          onDragStart={handleDragStart}
          onMoleculeDragStart={handleMoleculeDragStart}
          onElementClick={handleElementClick}
          savedMolecules={savedMolecules}
          onRemoveSavedMolecule={handleRemoveSavedMolecule}
          onAddMoleculeToWorkspace={handleAddMoleculeToWorkspace}
        />
        
        <Workspace
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          isDragOver={isDragOver}
          workspaceElements={workspaceElements}
          setWorkspaceElements={setWorkspaceElements}
          onSaveMolecule={handleSaveMolecule}
          savedMolecules={savedMolecules}
        />
        
        <ElementDetailModal
          element={selectedElement}
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
        />
      </div>
    </>
  );
};

export default Index;
