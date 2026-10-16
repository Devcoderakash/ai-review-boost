import { create } from "zustand";

interface FeedbackData {
  comment: string;
  suggestions: string;
  contact: string;
  productQualityIssue: boolean;
  deliveryIssue: boolean;
  staffBehaviorIssue: boolean;
}

interface ReviewState {
  rating: number;
  reviews: string[];
  selectedReviewIndex: number;
  isGenerating: boolean;
  feedback: FeedbackData;
  setRating: (rating: number) => void;
  setReviews: (reviews: string[]) => void;
  setSelectedReviewIndex: (index: number) => void;
  updateReviewText: (index: number, text: string) => void;
  setIsGenerating: (isGenerating: boolean) => void;
  setFeedback: (feedback: Partial<FeedbackData>) => void;
  generateMockReviews: (businessName: string, rating: number) => Promise<void>;
  regenerateReviewCard: (businessName: string, rating: number, index: number) => Promise<void>;
  resetStore: () => void;
}

const casualSamples = [
  (biz: string) =>
    `Beautiful furniture collection and very helpful staff. Delivery was smooth and the quality exceeded expectations.`,
  (biz: string) =>
    `Very satisfied with the sofa set we purchased at ${biz}. Staff behavior was professional and the finishing quality is excellent.`,
  (biz: string) =>
    `Fantastic showroom! Found exactly what we needed. Highly recommend ${biz} for premium home furniture!`,
];

const formalSamples = [
  (biz: string) =>
    `Great experience at ${biz}. The showroom has modern designs and the pricing was reasonable.`,
  (biz: string) =>
    `Highly satisfied with the premium dining table set from ${biz}. The craftsmanship, joinery, and finish are absolutely top-tier.`,
  (biz: string) =>
    `A wonderful store for high-end decor. The customer representatives at ${biz} are incredibly polite, patient, and knowledgeable.`,
];

const shortSamples = [
  (biz: string) =>
    `Exceptional wood quality and extremely smooth delivery. Strongly recommend ${biz}!`,
  (biz: string) =>
    `Stunning collection, very helpful team, and premium finishing. 10/10 experience!`,
  (biz: string) =>
    `Best furniture shopping experience. Quality is stellar and pricing is highly fair.`,
];

const threeStarSamples = [
  (biz: string) =>
    `Nice designs at ${biz}, but shipping took two days longer than promised. Quality of the dresser is good though.`,
  (biz: string) =>
    `Showroom has a great collection, but the customer service desk was understaffed during our weekend visit.`,
  (biz: string) =>
    `Decent furniture, but prices are a bit on the higher side compared to online stores. Very good build quality though.`,
];

const initialFeedback: FeedbackData = {
  comment: "",
  suggestions: "",
  contact: "",
  productQualityIssue: false,
  deliveryIssue: false,
  staffBehaviorIssue: false,
};

export const useReviewStore = create<ReviewState>((set, get) => ({
  rating: 0,
  reviews: [],
  selectedReviewIndex: 0,
  isGenerating: false,
  feedback: initialFeedback,

  setRating: (rating) => set({ rating }),
  setReviews: (reviews) => set({ reviews }),
  setSelectedReviewIndex: (selectedReviewIndex) => set({ selectedReviewIndex }),

  updateReviewText: (index, text) =>
    set((state) => {
      const updated = [...state.reviews];
      updated[index] = text;
      return { reviews: updated };
    }),

  setIsGenerating: (isGenerating) => set({ isGenerating }),

  setFeedback: (newFeedback) =>
    set((state) => ({
      feedback: { ...state.feedback, ...newFeedback },
    })),

  generateMockReviews: async (businessName, rating) => {
    set({ isGenerating: true });
    // Simulate AI generation lag
    await new Promise((resolve) => setTimeout(resolve, 1400));

    let drafts: string[] = [];
    if (rating >= 4) {
      drafts = [
        casualSamples[0](businessName),
        formalSamples[0](businessName),
        casualSamples[1](businessName),
      ];
    } else {
      drafts = [
        threeStarSamples[0](businessName),
        threeStarSamples[1](businessName),
        threeStarSamples[2](businessName),
      ];
    }

    set({
      reviews: drafts,
      selectedReviewIndex: 0,
      isGenerating: false,
    });
  },

  regenerateReviewCard: async (businessName, rating, index) => {
    // Simulate minor AI loading time
    await new Promise((resolve) => setTimeout(resolve, 700));

    let newDraft = "";
    if (rating >= 4) {
      const pool = index === 0 ? casualSamples : index === 1 ? formalSamples : shortSamples;
      newDraft = pool[Math.floor(Math.random() * pool.length)](businessName);
    } else {
      newDraft =
        threeStarSamples[Math.floor(Math.random() * threeStarSamples.length)](businessName);
    }

    set((state) => {
      const updated = [...state.reviews];
      updated[index] = newDraft;
      return { reviews: updated };
    });
  },

  resetStore: () =>
    set({
      rating: 0,
      reviews: [],
      selectedReviewIndex: 0,
      isGenerating: false,
      feedback: initialFeedback,
    }),
}));
