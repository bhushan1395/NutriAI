import test from 'node:test';
import assert from 'node:assert/strict';

import {
  filterCandidateMeals,
  generatePersonalizedPlan
} from '../src/data/mealPlannerData.js';

test('Meal filter must respect excluded allergen tags', () => {
  const excluded = ['gluten', 'seafood'];

  const meals = filterCandidateMeals(
    'lunch',
    'low_carb',
    excluded
  );

  for (const meal of meals) {
    const hasExcludedAllergen = 
      (meal.allergens || []).some(
        allergen => excluded.includes(allergen)
      );

    assert.equal(
      hasExcludedAllergen,
      false,
      `Excluded allergen found in: ${meal.title}`
    );
  }
});

test('Vegan meals must respect dietary preference', () => {
  const meals = filterCandidateMeals(
    'breakfast',
    'vegan',
    []
  );

  for (const meal of meals) {
    assert.equal(meal.diet, 'vegan');
  }
});
test('Planner rejects underage profiles', () => {
  const plan = generatePersonalizedPlan({ age: 16 });
  assert.equal(plan, null);
});

test('Planner rejects invalid height', () => {
  const plan = generatePersonalizedPlan({ height: 300 });
  assert.equal(plan, null);
});

test('Planner records submitted height', () => {
  const plan = generatePersonalizedPlan({
    height: 181,
    goal: 'maintenance'
  });

  assert.equal(plan.meta.userProfile.height, 181);
});
test('Daily planner generates exactly one day', () => {
  const plan = generatePersonalizedPlan({
    planDuration: 'daily',
    goal: 'maintenance'
  });

  assert.equal(plan.days.length, 1);
});

test('Weekly planner generates exactly seven days', () => {
  const plan = generatePersonalizedPlan({
    planDuration: 'weekly',
    goal: 'maintenance'
  });

  assert.equal(plan.days.length, 7);
});
