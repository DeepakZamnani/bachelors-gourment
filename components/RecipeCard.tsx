import React from 'react';
import { Recipe } from '../types';
import { Clock, BarChart, ChefHat, CheckCircle2 } from 'lucide-react';

interface RecipeCardProps {
  recipe: Recipe;
  onReset: () => void;
}

const RecipeCard: React.FC<RecipeCardProps> = ({ recipe, onReset }) => {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden">
        {/* Header Section */}
        <div className="bg-slate-900 text-white p-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 -mt-4 -mr-4 text-slate-800 opacity-20">
            <ChefHat size={120} />
          </div>
          <h2 className="text-2xl font-bold mb-2 relative z-10">{recipe.title}</h2>
          <p className="text-slate-300 text-sm leading-relaxed relative z-10">{recipe.description}</p>
          
          <div className="flex flex-wrap gap-4 mt-6 text-xs font-medium tracking-wide uppercase relative z-10 text-slate-400">
            <div className="flex items-center bg-slate-800 px-3 py-1 rounded-full border border-slate-700">
              <Clock size={14} className="mr-1.5 text-orange-400" />
              Prep: {recipe.prepTime}
            </div>
            <div className="flex items-center bg-slate-800 px-3 py-1 rounded-full border border-slate-700">
              <Clock size={14} className="mr-1.5 text-orange-400" />
              Cook: {recipe.cookTime}
            </div>
            <div className="flex items-center bg-slate-800 px-3 py-1 rounded-full border border-slate-700">
              <BarChart size={14} className="mr-1.5 text-orange-400" />
              {recipe.difficulty}
            </div>
          </div>
        </div>

        <div className="p-6">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Ingredients Column */}
            <div>
              <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4 border-b pb-2">Ingredients</h3>
              <ul className="space-y-2">
                {recipe.ingredients.map((ing, idx) => (
                  <li key={idx} className="flex items-start text-sm text-gray-700">
                    <span className="w-1.5 h-1.5 bg-orange-500 rounded-full mt-1.5 mr-2.5 flex-shrink-0"></span>
                    {ing}
                  </li>
                ))}
              </ul>

              <div className="mt-8">
                 <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4 border-b pb-2">Chef's Notes</h3>
                 <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 text-sm text-yellow-800 italic rounded-r-lg">
                   "{recipe.chefNotes}"
                 </div>
              </div>
            </div>

            {/* Instructions Column */}
            <div>
              <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4 border-b pb-2">Preparation</h3>
              <ol className="space-y-6">
                {recipe.steps.map((step, idx) => (
                  <li key={idx} className="flex">
                    <div className="flex-shrink-0 mr-4">
                      <div className="w-8 h-8 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center font-bold text-sm border border-slate-200">
                        {idx + 1}
                      </div>
                    </div>
                    <p className="text-sm text-gray-600 leading-relaxed pt-1">
                      {step}
                    </p>
                  </li>
                ))}
              </ol>
              
              <div className="mt-8">
                <h4 className="text-xs font-semibold text-gray-500 uppercase mb-2">Equipment Used</h4>
                <div className="flex flex-wrap gap-2">
                  {recipe.equipmentNeeded.map((eq, i) => (
                    <span key={i} className="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium bg-gray-100 text-gray-800">
                      {eq}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div className="mt-8 text-center pb-8">
        <button 
          onClick={onReset}
          className="bg-white text-gray-700 border border-gray-300 font-medium py-3 px-8 rounded-lg shadow-sm hover:bg-gray-50 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500"
        >
          Start New Recipe
        </button>
      </div>
    </div>
  );
};

export default RecipeCard;