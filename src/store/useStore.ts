import { create } from 'zustand';

export interface Product {
  id: string;
  name: string;
  category: string;
  activeIngredient: string;
  concentration: string;
  price: number;
  rating: number;
  reviewsCount: number;
  description: string;
  benefits: string[];
  usage: string;
  skinConcerns: string[];
  imageUrl: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Message {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: Date;
}

export const PRODUCTS: Product[] = [
  {
    id: 'snail-essence',
    name: 'Advanced Snail 96 Mucin Power Essence',
    category: 'Essence',
    activeIngredient: 'Snail Secretion Filtrate',
    concentration: '96.3%',
    price: 25,
    rating: 4.9,
    reviewsCount: 1420,
    description: 'A light-viscosity essence that absorbs instantly to deliver deep hydration, accelerate cellular repair, and soothe acne-prone skin from within.',
    benefits: ['Deeply replenishes dry skin', 'Catalyzes rapid cell repair', 'Fades post-inflammatory scars', 'Smooths irregular textures'],
    usage: 'After cleansing and toning, apply a small amount to your entire face. Gently pat using fingertips to aid absorption.',
    skinConcerns: ['Dryness', 'Acne Scars', 'Dehydration', 'Redness'],
    imageUrl: '/products/snail_essence.png',
  },
  {
    id: 'niacinamide-serum',
    name: 'The Niacinamide 15 Serum',
    category: 'Serum',
    activeIngredient: 'Niacinamide',
    concentration: '15.0%',
    price: 28,
    rating: 4.8,
    reviewsCount: 890,
    description: 'A clinical-strength serum combining pure Niacinamide and Zinc PCA to tighten dilated pore walls, balance excess sebum, and correct blemishes.',
    benefits: ['Tightens enlarged pores', 'Balances oil gland production', 'Corrects active blemishes', 'Even out skin tone flushes'],
    usage: 'Apply a few drops during your serum step. Gently massage from the center of the face outwards.',
    skinConcerns: ['Acne', 'Enlarged Pores', 'Uneven Texture', 'Oily Skin'],
    imageUrl: '/products/niacinamide.png',
  },
  {
    id: 'gel-cleanser',
    name: 'Low pH Good Morning Gel Cleanser',
    category: 'Cleanser',
    activeIngredient: 'Tea Tree Oil + BHA',
    concentration: '0.5%',
    price: 14,
    rating: 4.8,
    reviewsCount: 2150,
    description: 'A gentle gel cleanser formulated with mild botanical ingredients and acidic pH parameters to clean skin without striping its natural barrier.',
    benefits: ['Gently purges pore debris', 'Suppresses active acne bacteria', 'Protects natural skin pH levels', 'Hydrates while cleansing skin'],
    usage: 'Massage a small amount onto wet skin. Rinse thoroughly with lukewarm water.',
    skinConcerns: ['Sensitivity', 'Oily Skin', 'Acne', 'Dryness'],
    imageUrl: '/products/cleanser.png',
  },
  {
    id: 'clarifying-toner',
    name: 'AHA/BHA Clarifying Treatment Toner',
    category: 'Toner',
    activeIngredient: 'Salix Alba Bark Water',
    concentration: '10.0%',
    price: 19,
    rating: 4.7,
    reviewsCount: 1680,
    description: 'A daily clarifying spray toner that gently exfoliates, refines texture, and prevents whiteheads and blackheads from forming.',
    benefits: ['Exfoliates dead surface cells', 'Prevents blackhead formation', 'Refines rough skin texture', 'Clears congested pores'],
    usage: 'Spray onto a cotton pad and gently swipe across the face, avoiding the eye and mouth area.',
    skinConcerns: ['Uneven Texture', 'Enlarged Pores', 'Acne', 'Dullness'],
    imageUrl: '/products/toner.png',
  },
  {
    id: 'hyaluronic-cream',
    name: 'Hyaluronic Acid Intensive Cream',
    category: 'Moisturizer',
    activeIngredient: 'Sodium Hyaluronate',
    concentration: '3,000ppm',
    price: 24,
    rating: 4.7,
    reviewsCount: 650,
    description: 'An intensive, deeply hydrating cream that locks moisture within cellular structures, boosting elasticity and restoring a dewy K-beauty look.',
    benefits: ['Locks moisture for 72 hours', 'Plumps dehydration lines', 'Restores dry outer barriers', 'Promotes elastic dewy skin'],
    usage: 'Apply an appropriate amount as the final step of your skincare routine. Press gently into the skin for optimal absorption.',
    skinConcerns: ['Dryness', 'Dehydration', 'Fine Lines', 'Sensitivity'],
    imageUrl: '/products/hyaluronic.png',
  },
  {
    id: 'centella-cream',
    name: 'Centella Blemish Cream',
    category: 'Cream',
    activeIngredient: 'Centella Asiatica Leaf Water',
    concentration: '50.7%',
    price: 21,
    rating: 4.8,
    reviewsCount: 710,
    description: 'A clinical spot cream formulated to cool down active blemishes, reduce micro-vascular redness flushes, and heal skin irritations.',
    benefits: ['Soothes active breakouts rapidly', 'Clears reddish spot marks', 'Fortifies vascular cellular repair', 'Cools burning skin tissue'],
    usage: 'Apply a generous layer on active acne spots or spread a thin layer all over highly irritated areas.',
    skinConcerns: ['Redness', 'Acne', 'Sensitivity', 'Irritation'],
    imageUrl: '/products/centella.png',
  },
  {
    id: 'vitaminc-serum',
    name: 'The Vitamin C 23 Serum',
    category: 'Serum',
    activeIngredient: 'Pure Vitamin C (Ascorbic Acid)',
    concentration: '23.0%',
    price: 25,
    rating: 4.6,
    reviewsCount: 540,
    description: 'A highly concentrated pure Vitamin C serum stabilized with Tocopherol (Vitamin E) to fade hyperpigmentation, brighten spots, and shield skin oxidation.',
    benefits: ['Brightens hyperpigmentation', 'Fades post-acne dark spots', 'Shields cells from UV oxidation', 'Boosts natural skin glow'],
    usage: 'Shake gently before use. Apply 2-3 drops to clean skin. Follow with SPF if used during the daytime.',
    skinConcerns: ['Dullness', 'Hyperpigmentation', 'Dark Spots', 'Aging Skin'],
    imageUrl: '/products/vitaminc.png',
  },
  {
    id: 'pimple-patch',
    name: 'Acne Pimple Master Patch',
    category: 'Patch',
    activeIngredient: 'Hydrocolloid AD Technology',
    concentration: '100%',
    price: 6,
    rating: 4.9,
    reviewsCount: 3410,
    description: 'Thin, clear hydrocolloid patches that adhere to blemishes, absorbing oil and impurities while preventing secondary infection.',
    benefits: ['Absorbs blemish impurities', 'Accelerates acne healing', 'Prevents fingernail picking', 'Stays transparent on skin'],
    usage: 'Cleanse the area and let it dry. Select a patch larger than the blemish and apply directly.',
    skinConcerns: ['Acne', 'Irritation', 'Sensitivity'],
    imageUrl: '/products/patch.png',
  },
  {
    id: 'snail-cream',
    name: 'Advanced Snail 92 All In One Cream',
    category: 'Moisturizer',
    activeIngredient: 'Snail Secretion Filtrate',
    concentration: '92.0%',
    price: 22,
    rating: 4.8,
    reviewsCount: 1250,
    description: 'A multi-functional moisturizer that nourishes and plumps skin with 92% Snail Secretion Filtrate. It delivers intense hydration, speeds skin recovery, and calms irritated skin with a lightweight, non-greasy gel-cream feel.',
    benefits: ['Deeply moisturizes & plumps skin', 'Accelerates barrier healing', 'Calms redness & inflammation', 'Restores cell bounce & elasticity'],
    usage: 'Gently apply a proper amount of the cream to face, avoiding the eye and mouth area, after cleansing and prepping. Pat gently to aid absorption.',
    skinConcerns: ['Dryness', 'Redness', 'Sensitivity', 'Dehydration'],
    imageUrl: '/products/snail_cream.png',
  },
];

interface QuizAnswers {
  skinType: string;
  concern: string;
  sensitivity: string;
  acneLevel: string;
  goal: string;
}

interface AppStore {
  // Cart
  cart: CartItem[];
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  isCartOpen: boolean;
  setCartOpen: (open: boolean) => void;

  // Wishlist
  wishlist: string[];
  toggleWishlist: (productId: string) => void;

  // Skin Quiz
  quizStep: number;
  quizAnswers: QuizAnswers;
  setQuizAnswer: (key: keyof QuizAnswers, value: string) => void;
  nextQuizStep: () => void;
  prevQuizStep: () => void;
  resetQuiz: () => void;
  isQuizOpen: boolean;
  setQuizOpen: (open: boolean) => void;
  getQuizResult: () => Product[];

  // Assistant
  isAssistantOpen: boolean;
  setAssistantOpen: (open: boolean) => void;
  assistantMessages: Message[];
  sendAssistantMessage: (text: string) => void;
}

const initialQuizAnswers: QuizAnswers = {
  skinType: '',
  concern: '',
  sensitivity: '',
  acneLevel: '',
  goal: '',
};

export const useStore = create<AppStore>((set, get) => ({
  // Cart
  cart: [],
  isCartOpen: false,
  setCartOpen: (open) => set({ isCartOpen: open }),
  addToCart: (product, quantity = 1) => {
    set((state) => {
      const existing = state.cart.find((item) => item.product.id === product.id);
      if (existing) {
        return {
          cart: state.cart.map((item) =>
            item.product.id === product.id
              ? { ...item, quantity: item.quantity + quantity }
              : item
          ),
          isCartOpen: true,
        };
      }
      return { cart: [...state.cart, { product, quantity }], isCartOpen: true };
    });
  },
  removeFromCart: (productId) => {
    set((state) => ({
      cart: state.cart.filter((item) => item.product.id !== productId),
    }));
  },
  updateQuantity: (productId, quantity) => {
    if (quantity <= 0) {
      get().removeFromCart(productId);
      return;
    }
    set((state) => ({
      cart: state.cart.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      ),
    }));
  },
  clearCart: () => set({ cart: [] }),

  // Wishlist
  wishlist: [],
  toggleWishlist: (productId) => {
    set((state) => {
      const exists = state.wishlist.includes(productId);
      if (exists) {
        return { wishlist: state.wishlist.filter((id) => id !== productId) };
      }
      return { wishlist: [...state.wishlist, productId] };
    });
  },

  // Quiz
  quizStep: 0,
  quizAnswers: initialQuizAnswers,
  isQuizOpen: false,
  setQuizOpen: (open) => set({ isQuizOpen: open }),
  setQuizAnswer: (key, value) => {
    set((state) => ({
      quizAnswers: { ...state.quizAnswers, [key]: value },
    }));
  },
  nextQuizStep: () => set((state) => ({ quizStep: state.quizStep + 1 })),
  prevQuizStep: () => set((state) => ({ quizStep: Math.max(0, state.quizStep - 1) })),
  resetQuiz: () => set({ quizStep: 0, quizAnswers: initialQuizAnswers }),
  getQuizResult: () => {
    const { concern } = get().quizAnswers;
    // Map concerns to highly matching products
    if (concern === 'Acne & Clogged Pores') {
      return [PRODUCTS[1], PRODUCTS[7]]; // Niacinamide + Pimple Patch
    } else if (concern === 'Dehydration & Dryness') {
      return [PRODUCTS[0], PRODUCTS[4]]; // Snail Mucin + Hyaluronic Cream
    } else if (concern === 'Redness & Sensitivity') {
      return [PRODUCTS[2], PRODUCTS[5]]; // Gel Cleanser + Centella Cream
    } else if (concern === 'Dark Spots & Dullness') {
      return [PRODUCTS[6], PRODUCTS[3]]; // Vitamin C Serum + Toner
    }
    // Default fallback
    return [PRODUCTS[0], PRODUCTS[1], PRODUCTS[4]];
  },

  // Assistant
  isAssistantOpen: false,
  setAssistantOpen: (open) => set({ isAssistantOpen: open }),
  assistantMessages: [
    {
      id: 'welcome',
      sender: 'assistant',
      text: 'Greetings. I am COSRX Clinical Intelligence. Share your skincare concerns or ask me about our ingredient concentrations (e.g. Snail Mucin 96%, Niacinamide 15%). How may I assist your skin barrier today?',
      timestamp: new Date(),
    },
  ],
  sendAssistantMessage: (text) => {
    const userMsg: Message = {
      id: Math.random().toString(),
      sender: 'user',
      text,
      timestamp: new Date(),
    };

    set((state) => ({
      assistantMessages: [...state.assistantMessages, userMsg],
    }));

    // Simulated premium dermatological replies
    setTimeout(() => {
      let replyText = "I see. Achieving proper skin-barrier restoration requires specific active ingredients. For acne-prone skin, I strongly recommend our Niacinamide 15% Serum. For direct skin cell repair, our Advanced Snail Mucin 96% Essence provides intensive nourishment.";
      
      const query = text.toLowerCase();
      if (query.includes('snail') || query.includes('mucin')) {
        replyText = "Our Advanced Snail 96 Mucin Power Essence delivers 96.3% Snail Secretion Filtrate directly to dermal layers. It locks in severe hydration, heals post-acne scars rapidly, and is clinically proven safe for sensitive skin.";
      } else if (query.includes('niacinamide') || query.includes('pore') || query.includes('acne')) {
        replyText = "For blemishes and enlarged pores, our The Niacinamide 15 Serum utilizes a clinical 15% concentration of pure Niacinamide synergistic with Zinc PCA to balance sebum levels and refine skin texture within 2 weeks.";
      } else if (query.includes('dry') || query.includes('hydrate') || query.includes('hyaluronic')) {
        replyText = "Severe dehydration compromise your outer skin barrier. Our Hyaluronic Intensive Water Cream locks in deep moisture and creates a non-greasy double-layered lock. I recommend laying it over the Snail Mucin Essence.";
      } else if (query.includes('red') || query.includes('sensitive') || query.includes('centella') || query.includes('calm')) {
        replyText = "Skin redness is an inflammatory response. The Centella Soothing Balm uses 50% Centella Asiatica leaf water to immediately dissipate heat, soothe active breakouts, and promote micro-vascular repair.";
      } else if (query.includes('glow') || query.includes('bright') || query.includes('spots') || query.includes('vitamin')) {
        replyText = "To target hyperpigmentation, our The Vitamin C 23 Ampoule utilizes 23% pure Ascorbic Acid stabilized with Vitamin E. It boosts collagen, blocks melanin synthesis, and elevates overall skin radiance.";
      } else if (query.includes('routine') || query.includes('steps')) {
        replyText = "A clinical K-Beauty routine follows: 1) Cleansing, 2) Advanced Snail Essence (hydration & prep), 3) Targeted Serum (Niacinamide for acne, Vit C for brightening), and 4) Hyaluronic Acid Cream or Centella Balm (moisture barrier sealing). You can take our Skin Quiz to receive an automated tailored recommendation!";
      }

      const assistantMsg: Message = {
        id: Math.random().toString(),
        sender: 'assistant',
        text: replyText,
        timestamp: new Date(),
      };

      set((state) => ({
        assistantMessages: [...state.assistantMessages, assistantMsg],
      }));
    }, 1000);
  },
}));
