# BioPred AI

## Current State
New project. No existing application files.

## Requested Changes (Diff)

### Add
- Material Parameters Input form (composite type, base matrix, reinforcement type, percentages, temperature, pH, crosslinking toggle, CSV/JSON upload)
- AI prediction engine using regression models to estimate mechanical and degradation properties
- Prediction Results display: Young's Modulus, Tensile Strength, Fatigue Life, Degradation Rate, Reliability Score
- Degradation over time chart (30-day simulation)
- Comparative Mechanical Properties bar chart
- AI Model Insights card (model info, confidence, data points)
- Saved Projects system (save/load prediction sessions)
- Research Dashboard layout with sidebar navigation

### Modify
- N/A (new project)

### Remove
- N/A (new project)

## Implementation Plan
1. Backend: Store saved projects (material params + prediction results), support CRUD operations for projects
2. Backend: Implement prediction logic using mathematical regression models for biomaterial properties based on literature values for natural composites
3. Frontend: Research dashboard layout with sidebar, top nav, 3-column grid
4. Frontend: Material Parameters Input form card
5. Frontend: Prediction Results KPI card + charts (line + bar) using recharts
6. Frontend: AI Model Insights card, Saved Projects list, System Status card
