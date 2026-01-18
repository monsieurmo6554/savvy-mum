import {
  IonContent,
  IonPage,
  IonIcon,
  IonModal
} from '@ionic/react';
import { timeOutline, peopleOutline, walletOutline, lockClosed, chevronForward, bookmark, bookmarkOutline, closeCircle, checkmarkCircle } from 'ionicons/icons';
import { useState } from 'react';
import { useHistory } from 'react-router-dom';
import { useApp } from '../../contexts/AppContext';
import MotionPage from '../../components/MotionPage';
import './BatchCooking.css';

interface Recipe {
  id: number;
  title: string;
  description: string;
  whyItWorks: string;
  image: string;
  time: string;
  servings: string;
  costGBP: number;
  isPremium: boolean;
  ingredients?: string[];
  steps?: string[];
  freezerTip?: string;
}

const BatchCooking: React.FC = () => {
  const history = useHistory();
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);
  const { formatAmount, isItemSaved, saveItem, unsaveItem, isPremium } = useApp();

  // Costs in GBP (will be converted based on location)
  const recipes: Recipe[] = [
    {
      id: 1,
      title: "Family Shepherd's Pie",
      description: "A hearty classic that freezes beautifully. Make two and freeze one for busy weeknights.",
      whyItWorks: "Batch cooking reduces per-meal costs by up to 60% compared to buying ready meals.",
      image: "https://images.unsplash.com/photo-1600891964092-4316c288032e?w=400&h=300&fit=crop",
      time: "45 mins",
      servings: "6",
      costGBP: 1.80,
      isPremium: false,
      ingredients: [
        "500g ground beef or lamb",
        "1 onion, diced",
        "2 carrots, diced",
        "1 cup frozen peas",
        "2 tbsp tomato paste",
        "1 cup beef stock",
        "800g potatoes, peeled and cubed",
        "4 tbsp butter",
        "Salt and pepper to taste"
      ],
      steps: [
        "Brown the mince in a large pan, breaking it up as it cooks",
        "Add onion and carrots, cook until softened (5 mins)",
        "Stir in tomato paste and stock, simmer for 20 mins",
        "Meanwhile, boil potatoes until tender, then mash with butter",
        "Add peas to the mince, season well",
        "Transfer to baking dishes, top with mash",
        "Bake at 200°C for 25 mins until golden"
      ],
      freezerTip: "Cool completely, cover with foil, and freeze for up to 3 months. Defrost overnight in fridge before reheating."
    },
    {
      id: 2,
      title: "Batch Bolognese",
      description: "Triple batch recipe. Use with pasta, jacket potatoes, or lasagne throughout the week.",
      whyItWorks: "Cooking once for multiple meals saves time, energy bills, and reduces food waste.",
      image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400&h=300&fit=crop",
      time: "60 mins",
      servings: "8",
      costGBP: 1.50,
      isPremium: false,
      ingredients: [
        "750g ground beef",
        "2 onions, finely diced",
        "4 cloves garlic, minced",
        "2 carrots, grated",
        "2 celery sticks, diced",
        "2 cans (800g) chopped tomatoes",
        "2 tbsp tomato paste",
        "1 cup red wine or beef stock",
        "2 tsp dried oregano",
        "1 tsp sugar"
      ],
      steps: [
        "Brown mince in batches in a large pot, set aside",
        "Sauté onions, garlic, carrots and celery until soft",
        "Return mince to pot, add tomatoes and paste",
        "Pour in wine/stock, add herbs and sugar",
        "Simmer on low for 45 mins, stirring occasionally",
        "Season to taste and divide into portions"
      ],
      freezerTip: "Portion into freezer bags (lay flat to save space). Defrost in fridge or microwave. Great for pasta, lasagne, or jacket potatoes!"
    },
    {
      id: 3,
      title: "Creamy Chicken Curry",
      description: "Family-friendly curry that's mild enough for kids. Freezes perfectly for up to 3 months.",
      whyItWorks: "Homemade curry costs 70% less than takeaway and is much healthier.",
      image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400&h=300&fit=crop",
      time: "40 mins",
      servings: "6",
      costGBP: 2.10,
      isPremium: false,
      ingredients: [
        "800g chicken thighs, cubed",
        "1 large onion, sliced",
        "3 cloves garlic, minced",
        "2 tbsp mild curry powder",
        "1 can (400ml) coconut milk",
        "1 can (400g) chopped tomatoes",
        "1 cup chicken stock",
        "2 tbsp vegetable oil",
        "Fresh coriander to serve"
      ],
      steps: [
        "Season chicken and brown in batches, set aside",
        "Sauté onion until golden, add garlic",
        "Stir in curry powder, cook 1 minute",
        "Add tomatoes, coconut milk, and stock",
        "Return chicken, simmer for 25 mins",
        "Serve over rice with fresh coriander"
      ],
      freezerTip: "Freeze without rice in airtight containers. The sauce thickens as it sits - add a splash of water when reheating."
    },
    {
      id: 4,
      title: "Veggie Curry Week",
      description: "Unlock Premium for 50+ budget-friendly batch cooking recipes.",
      whyItWorks: "",
      image: "https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=400&h=300&fit=crop",
      time: "35 mins",
      servings: "6",
      costGBP: 1.20,
      isPremium: true
    },
    {
      id: 5,
      title: "Freezer Meatballs",
      description: "Make 100 meatballs in one session. Perfect for quick weeknight dinners.",
      whyItWorks: "",
      image: "https://images.unsplash.com/photo-1529042410759-befb1204b468?w=400&h=300&fit=crop",
      time: "50 mins",
      servings: "10",
      costGBP: 1.40,
      isPremium: true
    }
  ];

  const handleBookmark = (e: React.MouseEvent, recipeId: number) => {
    e.stopPropagation();
    if (isItemSaved(recipeId, 'recipe')) {
      unsaveItem(recipeId, 'recipe');
    } else {
      saveItem(recipeId, 'recipe');
    }
  };

  const handleRecipeClick = (recipe: Recipe) => {
    if (recipe.isPremium && !isPremium) {
      history.push('/profile');
    } else {
      setSelectedRecipe(recipe);
    }
  };

  return (
    <IonPage>
      <IonContent fullscreen className="cooking-content">
        <MotionPage>
        {/* Header */}
        <div className="cooking-header-section">
          <h1 className="cooking-title">Batch Cooking</h1>
          <p className="cooking-subtitle">Cook once, eat well all week</p>
        </div>

        {/* Savings Hero */}
        <div className="cooking-hero">
          <div className="cooking-hero-content">
            <p className="cooking-hero-label">Weekly Savings Potential</p>
            <h2 className="cooking-hero-amount">{formatAmount(80)}+</h2>
            <p className="cooking-hero-sub">with batch cooking meal plans</p>
          </div>
          <div className="cooking-hero-icon">
            <img
              src="https://em-content.zobj.net/source/apple/391/pot-of-food_1f372.png"
              alt="Cooking"
              className="cooking-hero-emoji"
            />
          </div>
        </div>

        {/* Recipes Grid */}
        <div className="recipes-section">
          <h3 className="recipes-section-title">Popular Recipes</h3>
          <div className="recipes-grid">
            {recipes.map((recipe) => {
              const isLocked = recipe.isPremium && !isPremium;
              return (
              <button
                type="button"
                key={recipe.id}
                className={`recipe-card-modern ${isLocked ? 'locked' : ''}`}
                onClick={() => handleRecipeClick(recipe)}
              >
                <div className="recipe-image-container">
                  <img src={recipe.image} alt={recipe.title} className="recipe-image" />
                  {isLocked && (
                    <div className="recipe-lock-overlay">
                      <IonIcon icon={lockClosed} className="recipe-lock-icon" />
                    </div>
                  )}
                  {isLocked && (
                    <span className="recipe-pro-badge">PRO</span>
                  )}
                  {!isLocked && (
                    <button
                      className={`recipe-bookmark-btn ${isItemSaved(recipe.id, 'recipe') ? 'saved' : ''}`}
                      onClick={(e) => handleBookmark(e, recipe.id)}
                    >
                      <IonIcon icon={isItemSaved(recipe.id, 'recipe') ? bookmark : bookmarkOutline} />
                    </button>
                  )}
                </div>
                <div className="recipe-content">
                  <h4 className="recipe-title">{recipe.title}</h4>
                  <p className="recipe-description">{recipe.description}</p>

                  {/* Why it works - Micro explanation */}
                  {(!recipe.isPremium || isPremium) && recipe.whyItWorks && (
                    <div className="recipe-why-section">
                      <p className="recipe-why-label">Why this works:</p>
                      <p className="recipe-why-text">{recipe.whyItWorks}</p>
                    </div>
                  )}

                  <div className="recipe-meta">
                    <div className="recipe-meta-item">
                      <IonIcon icon={timeOutline} />
                      <span>{recipe.time}</span>
                    </div>
                    <div className="recipe-meta-item">
                      <IonIcon icon={peopleOutline} />
                      <span>{recipe.servings}</span>
                    </div>
                    <div className="recipe-meta-item cost">
                      <IonIcon icon={walletOutline} />
                      <span>{formatAmount(recipe.costGBP)}/serving</span>
                    </div>
                  </div>
                </div>
              </button>
            );
            })}
          </div>
        </div>

        {/* Encouragement */}
        <div className="cooking-encouragement">
          <p className="cooking-encouragement-text">Meal prep is self-care - you're doing great!</p>
        </div>

        {/* Premium CTA - Only show for non-premium users */}
        {!isPremium && (
        <div className="cooking-cta-section">
          <button type="button" className="cooking-cta-card" onClick={() => history.push('/profile')}>
            <div className="cooking-cta-content">
              <span className="cooking-cta-badge">PRO</span>
              <div className="cooking-cta-text">
                <h3>Unlock 50+ Recipes</h3>
                <p>One less thing to worry about</p>
              </div>
            </div>
            <IonIcon icon={chevronForward} className="cooking-cta-arrow" />
          </button>
        </div>
        )}
        </MotionPage>

        {/* Recipe Detail Modal */}
        <IonModal
          isOpen={selectedRecipe !== null}
          onDidDismiss={() => setSelectedRecipe(null)}
          initialBreakpoint={0.9}
          breakpoints={[0, 0.9, 1]}
          className="recipe-detail-modal"
        >
          {selectedRecipe && (
            <div className="recipe-detail-sheet">
              <div className="recipe-detail-header">
                <button className="recipe-detail-close" onClick={() => setSelectedRecipe(null)}>
                  <IonIcon icon={closeCircle} />
                </button>
              </div>

              <div className="recipe-detail-hero">
                <img src={selectedRecipe.image} alt={selectedRecipe.title} className="recipe-detail-image" />
                <div className="recipe-detail-overlay">
                  <h2 className="recipe-detail-title">{selectedRecipe.title}</h2>
                  <div className="recipe-detail-meta">
                    <span className="recipe-detail-meta-item">
                      <IonIcon icon={timeOutline} /> {selectedRecipe.time}
                    </span>
                    <span className="recipe-detail-meta-item">
                      <IonIcon icon={peopleOutline} /> {selectedRecipe.servings} servings
                    </span>
                    <span className="recipe-detail-meta-item cost">
                      <IonIcon icon={walletOutline} /> {formatAmount(selectedRecipe.costGBP)}/serving
                    </span>
                  </div>
                </div>
              </div>

              <div className="recipe-detail-content">
                <p className="recipe-detail-description">{selectedRecipe.description}</p>

                <div className="recipe-detail-why">
                  <h3>Why this saves money</h3>
                  <p>{selectedRecipe.whyItWorks}</p>
                </div>

                {selectedRecipe.ingredients && (
                  <div className="recipe-detail-ingredients">
                    <h3>Ingredients</h3>
                    <ul className="ingredients-list">
                      {selectedRecipe.ingredients.map((ingredient, index) => (
                        <li key={index} className="ingredient-item">
                          <IonIcon icon={checkmarkCircle} className="ingredient-icon" />
                          <span>{ingredient}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {selectedRecipe.steps && (
                  <div className="recipe-detail-steps">
                    <h3>Instructions</h3>
                    <ol className="steps-list">
                      {selectedRecipe.steps.map((step, index) => (
                        <li key={index} className="step-item">
                          <span className="step-number">{index + 1}</span>
                          <span className="step-text">{step}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                )}

                {selectedRecipe.freezerTip && (
                  <div className="recipe-detail-freezer">
                    <span className="freezer-label">Freezer Tip</span>
                    <p>{selectedRecipe.freezerTip}</p>
                  </div>
                )}

                <button
                  className={`recipe-detail-save-btn ${isItemSaved(selectedRecipe.id, 'recipe') ? 'saved' : ''}`}
                  onClick={() => {
                    if (isItemSaved(selectedRecipe.id, 'recipe')) {
                      unsaveItem(selectedRecipe.id, 'recipe');
                    } else {
                      saveItem(selectedRecipe.id, 'recipe');
                    }
                  }}
                >
                  <IonIcon icon={isItemSaved(selectedRecipe.id, 'recipe') ? bookmark : bookmarkOutline} />
                  {isItemSaved(selectedRecipe.id, 'recipe') ? 'Saved' : 'Save This Recipe'}
                </button>
              </div>
            </div>
          )}
        </IonModal>
      </IonContent>
    </IonPage>
  );
};

export default BatchCooking;
