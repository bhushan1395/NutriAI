import React, { useState } from 'react';

import {
  filterCandidateMeals,
  weekDays
} from '../data/mealPlannerData';

export default function PortfolioMealPlanner() {
  const [diet, setDiet] = useState('omnivore');
  const [duration, setDuration] = useState('daily');

  const mealTypes = [
    'breakfast',
    'lunch',
    'snack',
    'dinner'
  ];

  const days = duration === 'daily'
    ? weekDays.slice(0, 1)
    : weekDays;

  return (
    <div className="portfolio-planner">
      <h1>NutriAI Smart Meal Planner</h1>

      <p>
        Explore meal ideas based on your dietary
        preferences.
      </p>

      <div className="portfolio-controls">
        <label>
          Dietary Preference
          <select
            value={diet}
            onChange={(e) => setDiet(e.target.value)}
          >
            <option value="omnivore">Omnivore</option>
            <option value="vegetarian">Vegetarian</option>
            <option value="vegan">Vegan</option>
            <option value="pescatarian">Pescatarian</option>
          </select>
        </label>

        <label>
          Plan Duration
          <select
            value={duration}
            onChange={(e) => setDuration(e.target.value)}
          >
            <option value="daily">Daily</option>
            <option value="weekly">Weekly</option>
          </select>
        </label>
      </div>

      {days.map((day, dayIndex) => (
        <section className="portfolio-day" key={day}>
          <h2>{day} — Meal Ideas</h2>

          <div className="portfolio-meal-grid">
            {mealTypes.map((type) => {
              const meals = filterCandidateMeals(
                type,
                diet,
                []
              );

              const meal = meals.length
                ? meals[dayIndex % meals.length]
                : null;

              return (
                <article
                  className="portfolio-meal"
                  key={type}
                >
                  <h3>{type}</h3>

                  {meal ? (
                    <>
                      <img
                        src={meal.image}
                        alt={meal.title}
                        loading="lazy"
                      />
                      <h4>{meal.title}</h4>
                    </>
                  ) : (
                    <p>No recipe available.</p>
                  )}
                </article>
              );
            })}
          </div>
        </section>
      ))}

      <p>
        Educational recipe suggestions only. This demo
        does not prescribe calorie targets or verify
        food allergy safety.
      </p>
    </div>
  );
}