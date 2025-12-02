import React, { useState } from 'react';
import Header from './components/Header';
import ImageUploader from './components/ImageUploader';
import EquipmentSelector from './components/EquipmentSelector';
import RecipeCard from './components/RecipeCard';
import { Equipment, Recipe, AnalysisState } from './types';
import { generateRecipeFromImage } from './services/geminiService';
import { Loader2, ChefHat } from 'lucide-react';

const App: React.FC = () => {
  const [selectedImageBase64, setSelectedImageBase64] = useState<string | null>(null);
  const [selectedEquipment, setSelectedEquipment] = useState<Equipment[]>([Equipment.INDUCTION, Equipment.KETTLE]);
  
  const [state, setState] = useState<AnalysisState>({
    isLoading: false,
    error: null,
    recipe: null,
  });

  const handleEquipmentToggle = (equipment: Equipment) => {
    setSelectedEquipment(prev => 
      prev.includes(equipment) 
        ? prev.filter(e => e !== equipment)
        : [...prev, equipment]
    );
  };

  const handleGenerateRecipe = async () => {
    if (!selectedImageBase64 || selectedEquipment.length === 0) return;

    setState({ isLoading: true, error: null, recipe: null });
    
    // Scroll to top to show loading clearly
    window.scrollTo({ top: 0, behavior: 'smooth' });

    try {
      const recipe = await generateRecipeFromImage(selectedImageBase64, selectedEquipment);
      setState({ isLoading: false, error: null, recipe });
    } catch (error) {
      setState({ 
        isLoading: false, 
        error: error instanceof Error ? error.message : "An unexpected error occurred.", 
        recipe: null 
      });
    }
  };

  const resetApp = () => {
    setSelectedImageBase64(null);
    setState({ isLoading: false, error: null, recipe: null });
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-12">
      <Header />

      <main className="max-w-4xl mx-auto px-4 pt-8">
        
        {/* Intro Section - Only show when no recipe and not loading */}
        {!state.recipe && !state.isLoading && (
          <div className="mb-8 text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Smart Kitchen Assistant</h2>
            <p className="text-gray-600 max-w-lg mx-auto">
              Upload a photo of your available ingredients. Get a professional, cookable recipe based on your equipment.
            </p>
          </div>
        )}

        {/* Input Form Section */}
        {!state.recipe && !state.isLoading && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 md:p-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <ImageUploader 
              onImageSelected={setSelectedImageBase64} 
              onClear={() => setSelectedImageBase64(null)} 
            />
            
            <EquipmentSelector 
              selectedEquipment={selectedEquipment}
              onToggle={handleEquipmentToggle}
            />

            <div className="mt-8 pt-6 border-t border-gray-100">
              <button
                onClick={handleGenerateRecipe}
                disabled={!selectedImageBase64 || selectedEquipment.length === 0}
                className={`
                  w-full py-4 px-6 rounded-lg text-white font-semibold text-lg shadow-md transition-all
                  flex items-center justify-center space-x-2
                  ${(!selectedImageBase64 || selectedEquipment.length === 0)
                    ? 'bg-gray-300 cursor-not-allowed'
                    : 'bg-orange-600 hover:bg-orange-700 hover:shadow-lg transform active:scale-[0.98]'
                  }
                `}
              >
                <ChefHat size={24} />
                <span>Generate Recipe</span>
              </button>
            </div>

            {state.error && (
              <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 text-center text-sm">
                {state.error}
              </div>
            )}
          </div>
        )}

        {/* Loading State */}
        {state.isLoading && (
          <div className="flex flex-col items-center justify-center py-20 animate-in fade-in duration-500">
            <div className="relative">
              <div className="absolute inset-0 bg-orange-100 rounded-full animate-ping opacity-75"></div>
              <div className="relative bg-white p-4 rounded-full shadow-lg border border-orange-100">
                <Loader2 className="w-10 h-10 text-orange-600 animate-spin" />
              </div>
            </div>
            <h3 className="mt-6 text-xl font-semibold text-gray-900">Analyzing ingredients...</h3>
            <p className="mt-2 text-gray-500 text-center max-w-md">
              Identifying ingredients and crafting a recipe compatible with your {selectedEquipment.join(' & ')}.
            </p>
          </div>
        )}

        {/* Recipe Result */}
        {state.recipe && (
          <RecipeCard recipe={state.recipe} onReset={resetApp} />
        )}

      </main>
    </div>
  );
};

export default App;