export interface ProductSpec {
  label: string;
  val: string;
}

export interface ProductHowToStep {
  title: string;
  desc: string;
  badge?: string;
  spec?: string;
  proTip?: string;
}

export interface ProductApplicationProcedure {
  heading: string;
  steps: {
    title: string;
    desc: string;
  }[];
}

export interface ProductStorageInfo {
  substrates: string;
  storage: string;
  shelfLife: string;
}

export interface ProductFaq {
  question: string;
  answer: string;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  tag: string;
  image: string;
  shortDesc: string;
  fullDesc: string;
  seoTitle?: string;
  seoDescription?: string;
  keywords?: string[];
  specs: ProductSpec[];
  benefits: string[];
  uses: string;
  packSizes: string[];
  badge?: string;
  featured?: boolean;
  howToUseSteps?: ProductHowToStep[];
  applicationProcedure?: ProductApplicationProcedure;
  storageInfo?: ProductStorageInfo;
  faqs?: ProductFaq[];
}

export interface QuoteFormData {
  fullName: string;
  companyName: string;
  email: string;
  phone: string;
  productInterest: string;
  projectType: string;
  message: string;
}
