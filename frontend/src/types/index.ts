export interface User {
  id: string;
  name: string;
  email: string;
  created_at?: string;
}

export interface SkinInformation {
  skin_type: 'dry' | 'oily' | 'combination' | 'normal' | 'sensitive';
  primary_concerns: string[];
  climate: string;
  sun_exposure_level: string;
  makeup_frequency: string;
}

export interface Preferences {
  routine_complexity: 'minimal' | 'balanced' | 'comprehensive';
  explanation_style: 'concise' | 'detailed' | 'scientific';
  fragrance_free_only: boolean;
  vegan_only: boolean;
}

export interface SkinProfile {
  id: string;
  user_id: string;
  skin_information: SkinInformation;
  preferences: Preferences;
  sensitivities: string[];
  updated_at: string;
}

export interface VisibleCharacteristic {
  name: string;
  observation: string;
  confidence: number;
  grade: 'low' | 'moderate' | 'prominent';
  description: string;
}

export interface ImageQualityResult {
  quality_score: number;
  resolution_ok: boolean;
  lighting_ok: boolean;
  blur_ok: boolean;
  face_visible: boolean;
  can_analyze: boolean;
  feedback: string;
}

export interface SkinObservation {
  id: string;
  user_id: string;
  image_url: string;
  quality_score: number;
  quality_details: {
    resolution_ok: boolean;
    lighting_ok: boolean;
    blur_ok: boolean;
    face_visible: boolean;
  };
  characteristics: VisibleCharacteristic[];
  created_at: string;
  notes?: string;
}

export interface Product {
  id: string;
  user_id: string;
  name: string;
  brand: string;
  category: string;
  ingredients: string[];
  used_in: ('morning' | 'night')[];
  image_url?: string;
  notes?: string;
  created_at: string;
}

export interface RoutineStep {
  step_number: number;
  step_name: string;
  product_id?: string;
  product_name?: string;
  category?: string;
  instructions?: string;
  frequency?: string;
}

export interface Routine {
  id: string;
  user_id: string;
  morning: RoutineStep[];
  night: RoutineStep[];
  updated_at: string;
}

export interface IngredientDetail {
  name: string;
  general_role: string;
  routine_relevance: string;
  sensitivity_considerations: string;
  known_compatibilities: string[];
  known_cautions: string[];
  source_grounded: boolean;
}

export interface IngredientExtractResponse {
  detected_count: number;
  raw_ingredients: string[];
  detailed_analysis: IngredientDetail[];
  disclaimer: string;
}

export interface AIRoutineReview {
  summary: string;
  what_looks_good: string[];
  potential_considerations: string[];
  safety_notes: string[];
  suggested_adjustments: string[];
  sources: string[];
  confidence: string;
  disclaimer: string;
}

export interface AIRoutineOptimize {
  summary: string;
  morning_routine: RoutineStep[];
  night_routine: RoutineStep[];
  optimization_rationale: string[];
  safety_notes: string[];
  sources: string[];
  disclaimer: string;
}

export interface AIProgressReport {
  summary: string;
  trends: {
    metric: string;
    baseline: string;
    current: string;
    direction: 'improving' | 'stable' | 'needs_attention';
    change: string;
  }[];
  key_observations: string[];
  routine_correlation_note: string;
  lighting_caveat: string;
  disclaimer: string;
}

export interface AIChatMessage {
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp?: string;
  sources?: string[];
}

export interface SafetyRuleResult {
  rule_id: string;
  name: string;
  passed: boolean;
  severity: 'info' | 'warning' | 'critical';
  message: string;
  details?: Record<string, any>;
}

export interface SafetyCheckResponse {
  overall_safe: boolean;
  safety_score: number;
  rule_results: SafetyRuleResult[];
  warnings: string[];
  recommendations: string[];
  disclaimer: string;
}
