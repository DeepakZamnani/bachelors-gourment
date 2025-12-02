export interface Recipe {
  title: string;
  description: string;
  ingredients: string[];
  equipmentNeeded: string[];
  prepTime: string;
  cookTime: string;
  difficulty: string;
  steps: string[];
  chefNotes: string;
}

export enum Equipment {
  INDUCTION = 'Induction Cooktop',
  KETTLE = 'Electric Kettle',
  MICROWAVE = 'Microwave',
  STOVE = 'Gas Stove',
  TOASTER = 'Toaster'
}

export interface AnalysisState {
  isLoading: boolean;
  error: string | null;
  recipe: Recipe | null;
}