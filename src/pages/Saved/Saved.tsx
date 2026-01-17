import {
  IonContent,
  IonPage,
  IonCard,
  IonCardContent,
  IonIcon,
  IonButton,
  IonChip,
  IonModal
} from '@ionic/react';
import { bookmark, bulb, swapHorizontal, restaurant, trashOutline, closeCircle } from 'ionicons/icons';
import { useState } from 'react';
import { useHistory } from 'react-router-dom';
import { useApp } from '../../contexts/AppContext';
import MotionPage from '../../components/MotionPage';
import './Saved.css';

// Import interfaces and data from other pages
interface Tip {
  id: number;
  title: string;
  description: string;
  whyItWorks: string;
  savingsGBP: number;
  savingsLabel: string;
  category: string;
  image: string;
  isPremium: boolean;
  actionSteps: string[];
  proTip?: string;
  customSavingsText?: string;
}

interface Swap {
  id: number;
  category: string;
  original: {
    name: string;
    priceGBP: number;
    image: string;
  };
  swap: {
    name: string;
    priceGBP: number;
    image: string;
  };
  savingsGBP: number;
  whyItWorks: string;
  isLocked?: boolean;
  whereToBuy?: string[];
  tips?: string[];
}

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

const Saved: React.FC = () => {
  const history = useHistory();
  const { savedItems, unsaveItem, formatAmount } = useApp();
  const [selectedTip, setSelectedTip] = useState<Tip | null>(null);
  const [selectedSwap, setSelectedSwap] = useState<Swap | null>(null);
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);

  // Import data from other pages - same data structures
  const allTips: Tip[] = [
    {
      id: 1,
      title: 'Switch to Store Brands',
      description: 'Most supermarket own-brands are made in the same factories as premium brands.',
      whyItWorks: 'Switching to store brands can cut grocery bills by 20-30% without changing habits.',
      savingsGBP: 15,
      savingsLabel: '/week',
      category: 'Grocery',
      image: 'https://images.unsplash.com/photo-1604719312566-8912e9227c6a?w=200&h=200&fit=crop',
      isPremium: false,
      actionSteps: [
        'Start with pantry staples like flour, sugar, and pasta',
        'Try store-brand cleaning products - same active ingredients',
        'Compare ingredients lists - often identical to name brands',
        'Keep a list of swaps that work for your family'
      ],
      proTip: 'Aldi and Lidl store brands are often award-winning quality at fraction of the price!'
    },
    {
      id: 2,
      title: 'Meal Prep Sundays',
      description: 'Dedicate 2 hours on Sunday to prep meals for the week. Reduces takeaway temptation.',
      whyItWorks: 'Families who meal prep save an average of 23% on food costs and waste 60% less.',
      savingsGBP: 30,
      savingsLabel: '/week',
      category: 'Cooking',
      image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=200&h=200&fit=crop',
      isPremium: false,
      actionSteps: [
        'Plan 5 dinners on Saturday evening',
        'Write a shopping list based on your plan',
        'Prep vegetables and proteins on Sunday',
        'Store in labeled containers with dates'
      ],
      proTip: 'Start small - even prepping just 2-3 meals makes a difference!'
    },
    {
      id: 3,
      title: 'Energy Bill Audit',
      description: 'Switch appliances off at the wall, use LED bulbs, and wash clothes at 30°C.',
      whyItWorks: 'Small daily changes can reduce energy bills by 10-15% - that adds up over a year.',
      savingsGBP: 20,
      savingsLabel: '/month',
      category: 'Bills',
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=200&h=200&fit=crop',
      isPremium: false,
      actionSteps: [
        'Switch all bulbs to LED - they last 25x longer',
        'Unplug phone chargers when not in use',
        'Wash clothes at 30°C - modern detergents work great',
        'Use a smart power strip for TV and gaming setup'
      ],
      proTip: 'A hot water bottle costs pennies vs electric blankets - old school wins!'
    },
    {
      id: 4,
      title: 'Freeze Bread & Milk',
      description: 'Buy reduced items near closing time and freeze immediately.',
      whyItWorks: 'Reduced section shopping can save up to 75% on staples that freeze perfectly.',
      savingsGBP: 10,
      savingsLabel: '/week',
      category: 'Grocery',
      image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=200&h=200&fit=crop',
      isPremium: false,
      actionSteps: [
        'Learn your local store\'s reduction times (usually 7-8pm)',
        'Freeze bread slices flat - toast straight from frozen',
        'Freeze milk in original container (leave room to expand)',
        'Batch buy and freeze reduced meat and fish'
      ],
      proTip: 'Download the Too Good To Go app for surprise bags of reduced food!'
    }
  ];

  const allSwaps: Swap[] = [
    {
      id: 1,
      category: 'Tinned Goods',
      original: {
        name: 'Heinz Baked Beans',
        priceGBP: 1.20,
        image: 'https://images.unsplash.com/photo-1584568694244-14fbdf83bd30?w=100&h=100&fit=crop'
      },
      swap: {
        name: 'Store Brand Beans',
        priceGBP: 0.29,
        image: 'https://images.unsplash.com/photo-1584568694244-14fbdf83bd30?w=100&h=100&fit=crop'
      },
      savingsGBP: 0.91,
      whyItWorks: 'Store brand beans are often made in the same factories - same quality, lower price.',
      whereToBuy: ['Walmart', 'Target', 'Kroger', 'Aldi', 'Costco'],
      tips: [
        'Check the ingredients - often identical to name brands',
        'Buy in bulk when on sale for extra savings',
        'Store brands win blind taste tests regularly'
      ]
    },
    {
      id: 2,
      category: 'Cleaning',
      original: {
        name: 'Fairy Dish Soap',
        priceGBP: 2.50,
        image: 'https://images.unsplash.com/photo-1585421514284-efb74c2b69ba?w=100&h=100&fit=crop'
      },
      swap: {
        name: 'Store Brand Soap',
        priceGBP: 0.85,
        image: 'https://images.unsplash.com/photo-1585421514284-efb74c2b69ba?w=100&h=100&fit=crop'
      },
      savingsGBP: 1.65,
      whyItWorks: 'Cleaning products contain similar active ingredients regardless of brand.',
      whereToBuy: ['Walmart', 'Target', 'Dollar General', 'Aldi'],
      tips: [
        'Look for the same active ingredient percentages',
        'Concentrate formulas are often better value',
        'Dilute with water for even more savings'
      ]
    },
    {
      id: 3,
      category: 'Baby',
      original: {
        name: 'Pampers Diapers',
        priceGBP: 9.00,
        image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=100&h=100&fit=crop'
      },
      swap: {
        name: 'Store Brand Diapers',
        priceGBP: 3.50,
        image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=100&h=100&fit=crop'
      },
      savingsGBP: 5.50,
      whyItWorks: 'Store brand diapers pass the same safety tests and work just as well for most babies.',
      whereToBuy: ['Walmart (Parent\'s Choice)', 'Target (Up & Up)', 'Costco (Kirkland)', 'Amazon'],
      tips: [
        'Try a small pack first to check fit',
        'Costco Kirkland brand is highly rated by parents',
        'Subscribe & Save options give extra discounts'
      ]
    }
  ];

  const allRecipes: Recipe[] = [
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
    }
  ];

  const getSavedTips = () => {
    return allTips.filter(tip => savedItems.some(item => item.id === tip.id && item.type === 'tip'));
  };

  const getSavedSwaps = () => {
    return allSwaps.filter(swap => savedItems.some(item => item.id === swap.id && item.type === 'swap'));
  };

  const getSavedRecipes = () => {
    return allRecipes.filter(recipe => savedItems.some(item => item.id === recipe.id && item.type === 'recipe'));
  };

  const savedTips = getSavedTips();
  const savedSwaps = getSavedSwaps();
  const savedRecipes = getSavedRecipes();
  const totalSaved = savedTips.length + savedSwaps.length + savedRecipes.length;

  const handleUnsave = (e: React.MouseEvent, id: number, type: 'tip' | 'swap' | 'recipe') => {
    e.stopPropagation();
    unsaveItem(id, type);
  };

  const handleItemClick = (item: Tip | Swap | Recipe, type: 'tip' | 'swap' | 'recipe') => {
    if (type === 'tip') {
      setSelectedTip(item as Tip);
    } else if (type === 'swap') {
      setSelectedSwap(item as Swap);
    } else if (type === 'recipe') {
      setSelectedRecipe(item as Recipe);
    }
  };

  if (totalSaved === 0) {
    return (
      <IonPage>
        <IonContent fullscreen className="saved-content">
          <MotionPage>
            <div className="saved-header">
              <h1 className="saved-title">Saved Items</h1>
              <p className="saved-subtitle">Your bookmarked tips, swaps, and recipes</p>
            </div>
            <div className="empty-saved">
              <IonIcon icon={bookmark} className="empty-icon" />
              <h3 className="empty-title">No saved items yet</h3>
              <p className="empty-description">
                Start saving tips, swaps, and recipes you want to remember by tapping the bookmark icon.
              </p>
              <IonButton 
                fill="outline" 
                className="browse-button"
                onClick={() => history.push('/tips')}
              >
                Browse Tips
              </IonButton>
            </div>
          </MotionPage>
        </IonContent>
      </IonPage>
    );
  }

  return (
    <IonPage>
      <IonContent fullscreen className="saved-content">
        <MotionPage>
          <div className="saved-header">
            <h1 className="saved-title">Saved Items</h1>
            <p className="saved-subtitle">{totalSaved} saved item{totalSaved !== 1 ? 's' : ''}</p>
          </div>

          {/* Saved Tips */}
          {savedTips.length > 0 && (
            <div className="saved-section">
              <div className="section-header">
                <IonIcon icon={bulb} className="section-icon" />
                <h3 className="section-title">Tips ({savedTips.length})</h3>
              </div>
              <div className="saved-list">
                {savedTips.map((tip) => (
                  <IonCard 
                    key={`tip-${tip.id}`} 
                    className="saved-card"
                    button
                    onClick={() => handleItemClick(tip, 'tip')}
                  >
                  <IonCardContent>
                    <div className="saved-card-content">
                      <div className="saved-card-main">
                        <h4 className="saved-card-title">{tip.title}</h4>
                        <p className="saved-card-description">{tip.description}</p>
                        <div className="saved-card-footer">
                          <IonChip className="category-chip">{tip.category}</IonChip>
                          <IonChip className="savings-chip">
                            Save {formatAmount(tip.savingsGBP)}{tip.savingsLabel}
                          </IonChip>
                        </div>
                      </div>
                      <IonButton
                        fill="clear"
                        className="unsave-button"
                        onClick={(e) => handleUnsave(e, tip.id, 'tip')}
                      >
                        <IonIcon icon={trashOutline} />
                      </IonButton>
                    </div>
                  </IonCardContent>
                  </IonCard>
                ))}
              </div>
            </div>
          )}

          {/* Saved Swaps */}
          {savedSwaps.length > 0 && (
            <div className="saved-section">
              <div className="section-header">
                <IonIcon icon={swapHorizontal} className="section-icon" />
                <h3 className="section-title">Swaps ({savedSwaps.length})</h3>
              </div>
              <div className="saved-list">
                {savedSwaps.map((swap) => (
                  <IonCard 
                    key={`swap-${swap.id}`} 
                    className="saved-card"
                    button
                    onClick={() => handleItemClick(swap, 'swap')}
                  >
                  <IonCardContent>
                    <div className="saved-card-content">
                      <div className="saved-card-main">
                        <IonChip className="category-chip-small">{swap.category}</IonChip>
                        <h4 className="saved-card-title">{swap.original.name}</h4>
                        <p className="saved-card-swap">Try: {swap.swap.name}</p>
                        <IonChip className="savings-chip">{formatAmount(swap.savingsGBP)} saved</IonChip>
                      </div>
                      <IonButton
                        fill="clear"
                        className="unsave-button"
                        onClick={(e) => handleUnsave(e, swap.id, 'swap')}
                      >
                        <IonIcon icon={trashOutline} />
                      </IonButton>
                    </div>
                  </IonCardContent>
                  </IonCard>
                ))}
              </div>
            </div>
          )}

          {/* Saved Recipes */}
          {savedRecipes.length > 0 && (
            <div className="saved-section">
              <div className="section-header">
                <IonIcon icon={restaurant} className="section-icon" />
                <h3 className="section-title">Recipes ({savedRecipes.length})</h3>
              </div>
              <div className="saved-list">
                {savedRecipes.map((recipe) => (
                  <IonCard 
                    key={`recipe-${recipe.id}`} 
                    className="saved-card"
                    button
                    onClick={() => handleItemClick(recipe, 'recipe')}
                  >
                  <IonCardContent>
                    <div className="saved-card-content">
                      <div className="saved-card-main">
                        <h4 className="saved-card-title">{recipe.title}</h4>
                        <p className="saved-card-description">{recipe.description}</p>
                        <div className="saved-card-footer">
                          <span className="recipe-meta">{recipe.time}</span>
                          <span className="recipe-meta">{recipe.servings} servings</span>
                          <span className="recipe-meta">{formatAmount(recipe.costGBP)}/serving</span>
                        </div>
                      </div>
                      <IonButton
                        fill="clear"
                        className="unsave-button"
                        onClick={(e) => handleUnsave(e, recipe.id, 'recipe')}
                      >
                        <IonIcon icon={trashOutline} />
                      </IonButton>
                    </div>
                  </IonCardContent>
                  </IonCard>
                ))}
              </div>
            </div>
          )}
        </MotionPage>

        {/* Tip Detail Modal */}
        <IonModal
          isOpen={selectedTip !== null}
          onDidDismiss={() => setSelectedTip(null)}
          className="tip-detail-modal"
        >
          {selectedTip && (
            <div className="tip-detail-content">
              <button className="tip-detail-close" onClick={() => setSelectedTip(null)}>
                <IonIcon icon={closeCircle} />
              </button>
              <div className="tip-detail-header">
                <img src={selectedTip.image} alt={selectedTip.title} className="tip-detail-image" />
                <div className="tip-detail-header-text">
                  <span className="tip-detail-category">{selectedTip.category}</span>
                  <h2 className="tip-detail-title">{selectedTip.title}</h2>
                  <div className="tip-detail-savings">
                    {selectedTip.customSavingsText || `Save ${formatAmount(selectedTip.savingsGBP)}${selectedTip.savingsLabel}`}
                  </div>
                </div>
              </div>
              <div className="tip-detail-body">
                <p className="tip-detail-description">{selectedTip.description}</p>
                <div className="tip-detail-section">
                  <h3>Why It Works</h3>
                  <p>{selectedTip.whyItWorks}</p>
                </div>
                {selectedTip.actionSteps && selectedTip.actionSteps.length > 0 && (
                  <div className="tip-detail-section">
                    <h3>Action Steps</h3>
                    <ol className="tip-detail-steps">
                      {selectedTip.actionSteps.map((step, index) => (
                        <li key={index}>{step}</li>
                      ))}
                    </ol>
                  </div>
                )}
                {selectedTip.proTip && (
                  <div className="tip-detail-section tip-detail-pro">
                    <h3>Pro Tip</h3>
                    <p>{selectedTip.proTip}</p>
                  </div>
                )}
              </div>
            </div>
          )}
        </IonModal>

        {/* Swap Detail Modal */}
        <IonModal
          isOpen={selectedSwap !== null}
          onDidDismiss={() => setSelectedSwap(null)}
          className="swap-detail-modal"
        >
          {selectedSwap && (
            <div className="swap-detail-content">
              <button className="swap-detail-close" onClick={() => setSelectedSwap(null)}>
                <IonIcon icon={closeCircle} />
              </button>
              <div className="swap-detail-header">
                <span className="swap-detail-category">{selectedSwap.category}</span>
                <div className="swap-detail-comparison">
                  <div className="swap-detail-item original">
                    <img src={selectedSwap.original.image} alt={selectedSwap.original.name} />
                    <span className="swap-detail-name">{selectedSwap.original.name}</span>
                    <span className="swap-detail-price original">{formatAmount(selectedSwap.original.priceGBP)}</span>
                  </div>
                  <div className="swap-detail-arrow">→</div>
                  <div className="swap-detail-item swap">
                    <img src={selectedSwap.swap.image} alt={selectedSwap.swap.name} />
                    <span className="swap-detail-name">{selectedSwap.swap.name}</span>
                    <span className="swap-detail-price swap">{formatAmount(selectedSwap.swap.priceGBP)}</span>
                  </div>
                </div>
                <div className="swap-detail-savings">
                  <span>You save</span>
                  <span className="swap-detail-savings-amount">{formatAmount(selectedSwap.savingsGBP)}</span>
                </div>
              </div>
              <div className="swap-detail-body">
                <div className="swap-detail-section">
                  <h3>Why It Works</h3>
                  <p>{selectedSwap.whyItWorks}</p>
                </div>
                {selectedSwap.whereToBuy && selectedSwap.whereToBuy.length > 0 && (
                  <div className="swap-detail-section">
                    <h3>Where to Buy</h3>
                    <ul className="swap-detail-list">
                      {selectedSwap.whereToBuy.map((store, index) => (
                        <li key={index}>{store}</li>
                      ))}
                    </ul>
                  </div>
                )}
                {selectedSwap.tips && selectedSwap.tips.length > 0 && (
                  <div className="swap-detail-section">
                    <h3>Tips</h3>
                    <ul className="swap-detail-list">
                      {selectedSwap.tips.map((tip, index) => (
                        <li key={index}>{tip}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          )}
        </IonModal>

        {/* Recipe Detail Modal */}
        <IonModal
          isOpen={selectedRecipe !== null}
          onDidDismiss={() => setSelectedRecipe(null)}
          className="recipe-detail-modal"
        >
          {selectedRecipe && (
            <div className="recipe-detail-content">
              <button className="recipe-detail-close" onClick={() => setSelectedRecipe(null)}>
                <IonIcon icon={closeCircle} />
              </button>
              <div className="recipe-detail-header">
                <img src={selectedRecipe.image} alt={selectedRecipe.title} className="recipe-detail-image" />
                <div className="recipe-detail-header-text">
                  <h2 className="recipe-detail-title">{selectedRecipe.title}</h2>
                  <div className="recipe-detail-meta">
                    <span><IonIcon icon={restaurant} /> {selectedRecipe.time}</span>
                    <span><IonIcon icon={restaurant} /> {selectedRecipe.servings} servings</span>
                    <span><IonIcon icon={restaurant} /> {formatAmount(selectedRecipe.costGBP)}/serving</span>
                  </div>
                </div>
              </div>
              <div className="recipe-detail-body">
                <p className="recipe-detail-description">{selectedRecipe.description}</p>
                <div className="recipe-detail-section">
                  <h3>Why It Works</h3>
                  <p>{selectedRecipe.whyItWorks}</p>
                </div>
                {selectedRecipe.ingredients && selectedRecipe.ingredients.length > 0 && (
                  <div className="recipe-detail-section">
                    <h3>Ingredients</h3>
                    <ul className="recipe-detail-list">
                      {selectedRecipe.ingredients.map((ingredient, index) => (
                        <li key={index}>{ingredient}</li>
                      ))}
                    </ul>
                  </div>
                )}
                {selectedRecipe.steps && selectedRecipe.steps.length > 0 && (
                  <div className="recipe-detail-section">
                    <h3>Instructions</h3>
                    <ol className="recipe-detail-steps">
                      {selectedRecipe.steps.map((step, index) => (
                        <li key={index}>{step}</li>
                      ))}
                    </ol>
                  </div>
                )}
                {selectedRecipe.freezerTip && (
                  <div className="recipe-detail-section recipe-detail-pro">
                    <h3>Freezer Tip</h3>
                    <p>{selectedRecipe.freezerTip}</p>
                  </div>
                )}
              </div>
            </div>
          )}
        </IonModal>
      </IonContent>
    </IonPage>
  );
};

export default Saved;
