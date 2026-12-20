import React from 'react';

import {
  masterMealLibrary,
  weekDays
} from '../data/mealPlannerData';

export default function SharedMealPlan({ hash }) {
  let days = [];

  try {
    const params = new URLSearchParams(
      hash.replace(/^#/, '')
    );

    const raw = params.get('plan');

    if (!raw || raw.length > 4000) {
      throw new Error('Invalid plan');
    }

   const mealIds = raw.startsWith('[')
  ? JSON.parse(raw)
  : raw.split('~').map((day) => day.split('.'));

    if (
      !Array.isArray(mealIds) ||
      ![1, 7].includes(mealIds.length)
    ) {
      throw new Error('Invalid plan');
    }

    days = mealIds.map((day, index) => {
      if (!Array.isArray(day) || day.length !== 4) {
        throw new Error('Invalid meals');
      }

      const meals = day.map((id) =>
        masterMealLibrary.find((meal) => meal.id === id)
      );

      if (meals.some((meal) => !meal)) {
        throw new Error('Unknown recipe');
      }

      return {
        day: weekDays[index],
        meals
      };
    });
  } catch {
    return (
      <div className="portfolio-planner">
        <h1>Invalid Meal Plan Link</h1>
        <p>This shared link is incomplete or unavailable.</p>
      </div>
    );
  }

  return (
    <div className="portfolio-planner">
      <h1>Shared NutriAI Meal Plan</h1>

      <p>
        Explore the meal ideas shared by a NutriAI user.
      </p>

      {days.map((day) => (
        <section
          className="portfolio-day"
          key={day.day}
        >
          <h2>{day.day}</h2>

          <div className="portfolio-meal-grid">
            {day.meals.map((meal, index) => (
              <article
                className="portfolio-meal"
                key={`${meal.id}-${index}`}
              >
                <h3>{meal.mealType}</h3>

                <img
                  src={meal.image}
                  alt={meal.title}
                  loading="lazy"
                />

                <h4>{meal.title}</h4>

                <p>{meal.prepTime}</p>
              </article>
            ))}
          </div>
        </section>
      ))}

      <p>
        Shared meal ideas are for recipe inspiration.
        They are not personalized dietary prescriptions
        or verified allergy-safe recommendations.
      </p>
    </div>
  );
}