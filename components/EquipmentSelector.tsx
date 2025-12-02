import React from 'react';
import { Equipment } from '../types';
import { Zap, Coffee, Microwave, Flame, Disc } from 'lucide-react';

interface EquipmentSelectorProps {
  selectedEquipment: Equipment[];
  onToggle: (equipment: Equipment) => void;
}

const EquipmentSelector: React.FC<EquipmentSelectorProps> = ({ selectedEquipment, onToggle }) => {
  const equipmentOptions = [
    { value: Equipment.INDUCTION, label: 'Induction', icon: Zap },
    { value: Equipment.KETTLE, label: 'Kettle', icon: Coffee },
    { value: Equipment.MICROWAVE, label: 'Microwave', icon: Microwave },
    { value: Equipment.STOVE, label: 'Gas Stove', icon: Flame },
    { value: Equipment.TOASTER, label: 'Toaster', icon: Disc },
  ];

  return (
    <div className="mb-6">
      <h3 className="text-sm font-semibold text-gray-700 mb-3 uppercase tracking-wider">Available Equipment</h3>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {equipmentOptions.map((option) => {
          const isSelected = selectedEquipment.includes(option.value);
          const Icon = option.icon;
          return (
            <button
              key={option.value}
              onClick={() => onToggle(option.value)}
              className={`
                flex items-center justify-center space-x-2 px-4 py-3 rounded-lg border transition-all duration-200
                ${isSelected 
                  ? 'bg-orange-50 border-orange-500 text-orange-700 shadow-sm' 
                  : 'bg-white border-gray-200 text-gray-600 hover:bg-gray-50 hover:border-gray-300'
                }
              `}
              aria-pressed={isSelected}
            >
              <Icon size={18} />
              <span className="text-sm font-medium">{option.label}</span>
            </button>
          );
        })}
      </div>
      {selectedEquipment.length === 0 && (
        <p className="text-xs text-red-500 mt-2">Please select at least one cooking appliance.</p>
      )}
    </div>
  );
};

export default EquipmentSelector;