export type CoverageFaq = {
  question: string;
  answer: string;
};

export type CoverageItem = {
  title: string;
  description: string;
};

export type Coverage = {
  slug: string;
  name: string;
  icon: string;
  short: string;
  metaTitle: string;
  metaDescription: string;
  intro: string;
  covered: CoverageItem[];
  whoNeeds: string[];
  faqs: CoverageFaq[];
};

export const coverages: Coverage[] = [
  {
    slug: "business-owners-policy",
    name: "Business Owners Policy",
    icon: "/business-and-business.png",
    short:
      "Property and general liability bundled into one practical policy for small and mid-sized businesses.",
    metaTitle: "Business Owners Policy (BOP) Insurance in Ontario, CA",
    metaDescription:
      "Bundle commercial property and general liability with a Business Owners Policy. G2 Insurance helps Ontario, CA businesses compare BOP options from multiple carriers.",
    intro:
      "A Business Owners Policy — often called a BOP — combines commercial property and general liability coverage into a single policy built for small and mid-sized businesses. It's a practical foundation for offices, retail shops, restaurants, contractors, and warehouses that need both protection and simplicity.",
    covered: [
      {
        title: "Commercial property",
        description:
          "Your building, tenant improvements, equipment, inventory, and furniture, including coverage for fire, wind, theft, and vandalism.",
      },
      {
        title: "General liability",
        description:
          "Third-party bodily injury and property damage claims from customers, visitors, and vendors.",
      },
      {
        title: "Business income",
        description:
          "Optional coverage that can help replace lost income while your business recovers from a covered loss.",
      },
      {
        title: "Endorsements",
        description:
          "Many BOPs can be extended for glass, signs, newly acquired property, outdoor property, and other common needs.",
      },
    ],
    whoNeeds: [
      "Retail shops and boutiques",
      "Restaurants and cafés",
      "Professional offices",
      "Light contractors and trades",
      "Warehouses and storage operations",
      "Landlords of small commercial spaces",
    ],
    faqs: [
      {
        question: "What's the difference between a BOP and a commercial package policy?",
        answer:
          "Both combine property and liability coverage. A BOP is standardized and sized for small to mid-sized businesses, while a commercial package policy can be tailored for larger or more complex operations. We'll help you compare the two.",
      },
      {
        question: "Do I need a BOP if I rent my space?",
        answer:
          "Usually your landlord's policy does not cover your business property or your liability. A BOP — or a tenants' policy — can cover your improvements, contents, and operations.",
      },
    ],
  },
  {
    slug: "commercial-general-liability",
    name: "Commercial General Liability",
    icon: "/commercial-structures.png",
    short:
      "Essential protection against third-party claims of bodily injury, property damage, and advertising injury.",
    metaTitle: "Commercial General Liability Insurance in Ontario, CA",
    metaDescription:
      "General liability insurance for Ontario, CA businesses. Cover third-party injury, property damage, and lawsuits. Get a quote from an independent broker.",
    intro:
      "Commercial General Liability is the foundation of most business insurance programs. It responds when a customer, vendor, or visitor is hurt on your premises, when your work damages someone else's property, or when you face certain claims about your products or advertising.",
    covered: [
      {
        title: "Bodily injury",
        description:
          "Injuries to third parties — customers, visitors, or passersby — caused by your operations.",
      },
      {
        title: "Property damage",
        description: "Damage your business causes to someone else's property or premises.",
      },
      {
        title: "Personal & advertising injury",
        description:
          "Claims involving libel, slander, wrongful entry, or infringement in your advertising.",
      },
      {
        title: "Products & completed operations",
        description:
          "Claims arising from products you sell or completed work, such as a repair or installation.",
      },
    ],
    whoNeeds: [
      "Contractors and subcontractors",
      "Retail and wholesale businesses",
      "Restaurants and service businesses",
      "Landlords and property managers",
      "Event vendors and professionals",
      "Businesses that issue certificates of insurance",
    ],
    faqs: [
      {
        question: "Does general liability cover damage to my own property?",
        answer:
          "No. General liability covers damage your business causes to others. Your own building, equipment, and inventory are covered by commercial property insurance.",
      },
      {
        question: "How much general liability do I need?",
        answer:
          "Limits depend on your contracts, landlord, and risk exposure. Many carriers offer $1 million per occurrence / $2 million aggregate, with higher limits available. We'll check what your lease or customers require.",
      },
    ],
  },
  {
    slug: "commercial-property",
    name: "Commercial Property Insurance",
    icon: "/property-sale.png",
    short:
      "Protect your building, equipment, inventory, and tenant improvements from fire, theft, wind, and more.",
    metaTitle: "Commercial Property Insurance in Ontario, CA",
    metaDescription:
      "Protect buildings, equipment, inventory, and tenant improvements with commercial property insurance. Independent broker serving Ontario, CA and the Inland Empire.",
    intro:
      "Commercial Property Insurance protects the physical things your business depends on — your building, tenant improvements, equipment, inventory, and furnishings — when they're damaged by covered events like fire, lightning, wind, theft, or vandalism.",
    covered: [
      {
        title: "Buildings you own",
        description:
          "Your owned building and structures, or your tenant improvements if you lease the space.",
      },
      {
        title: "Business personal property",
        description: "Equipment, machinery, computers, furniture, fixtures, and supplies.",
      },
      {
        title: "Inventory",
        description: "Stock, raw materials, and goods waiting to be sold or shipped.",
      },
      {
        title: "Business income & extra expense",
        description:
          "Optional coverage that helps keep the lights on while you repair or relocate after a covered loss.",
      },
    ],
    whoNeeds: [
      "Warehouses and distribution",
      "Retail stores and showrooms",
      "Restaurants and food service",
      "Manufacturers and light industrial",
      "Office-based businesses",
      "Property owners and landlords",
    ],
    faqs: [
      {
        question: "What perils does commercial property insurance cover?",
        answer:
          "Most policies cover a named list of perils such as fire, lightning, windstorm, theft, vandalism, and water damage from a plumbing leak. Broader special-form options are available. Flood and earthquake are generally excluded and need separate coverage.",
      },
      {
        question: "Should I insure at replacement cost or actual cash value?",
        answer:
          "Replacement cost pays to replace property at today's prices, while actual cash value pays less depreciation. Many owners choose replacement cost so they can rebuild or replace without a shortfall.",
      },
    ],
  },
  {
    slug: "commercial-umbrella",
    name: "Commercial Umbrella Insurance",
    icon: "/umbrella.png",
    short:
      "An extra layer of liability protection above your general liability, auto, and employers' liability policies.",
    metaTitle: "Commercial Umbrella Insurance in Ontario, CA",
    metaDescription:
      "Add an extra layer of liability protection above your general liability, auto, and employers' liability policies. Get an umbrella quote from G2 Insurance.",
    intro:
      "A serious accident or lawsuit can cost far more than your primary policy limit. Commercial Umbrella Insurance adds an extra layer of liability protection above your commercial general liability, auto, and employers' liability coverage — and can respond to certain claims your primary policies exclude.",
    covered: [
      {
        title: "Excess liability",
        description:
          "Steps in after your auto, general liability, or employers' liability limit is used up.",
      },
      {
        title: "Broader protection",
        description:
          "Can respond to certain claims not covered by the underlying policy, where the umbrella allows.",
      },
      {
        title: "Defense costs",
        description: "Helps pay legal defense costs for covered claims after primary limits are exhausted.",
      },
      {
        title: "Higher limits for contracts",
        description:
          "Landlords, clients, and lenders often ask for $2 million to $5 million in liability limits. An umbrella gets you there.",
      },
    ],
    whoNeeds: [
      "Businesses with fleet vehicles",
      "Contractors with high-risk work",
      "Landlords and property owners",
      "Companies with contracts requiring higher limits",
      "Any business with employees",
      "Growing operations",
    ],
    faqs: [
      {
        question: "How much does an umbrella policy cost?",
        answer:
          "Umbrella premiums are often modest relative to the limit purchased, but they depend on your underlying policies, vehicles, revenue, and exposure. We can give you an estimate after reviewing what you already carry.",
      },
      {
        question: "Do I need an umbrella if I already have $1 million in general liability?",
        answer:
          "A single serious injury or multi-vehicle accident can exceed $1 million quickly. An umbrella adds a second layer of protection for a relatively small additional premium.",
      },
    ],
  },
  {
    slug: "garage-keepers-insurance",
    name: "Garage Keepers Insurance",
    icon: "/garage.png",
    short:
      "Protect customer vehicles while they are in your care, custody, or control for service, storage, or repair.",
    metaTitle: "Garage Keepers Insurance for Auto Shops in Ontario, CA",
    metaDescription:
      "Garage keepers coverage protects customer vehicles in your care, custody, or control. Serving auto repair shops, dealers, and parking operators in Ontario, CA and the Inland Empire.",
    intro:
      "Garage Keepers Insurance protects customers' vehicles while they are in your care, custody, or control at your business location. If a vehicle is damaged by fire, theft, vandalism, or collision while in your shop or lot, garage keepers coverage can respond — protecting your customer and your business.",
    covered: [
      {
        title: "Customer vehicle damage",
        description:
          "Damage to customer vehicles while at your covered location for service, repair, parking, or storage.",
      },
      {
        title: "Theft & vandalism",
        description: "Protection when a customer's vehicle is stolen or vandalized on your premises.",
      },
      {
        title: "Fire & weather",
        description: "Coverage for fire, storm, and similar damage to vehicles in your care.",
      },
      {
        title: "Collision",
        description:
          "Physical damage to customer vehicles from collisions on your lot or during a covered road test, subject to policy terms.",
      },
    ],
    whoNeeds: [
      "Auto repair and body shops",
      "Oil change and tire centers",
      "Car dealerships",
      "Auto detailing businesses",
      "Parking garages and valet services",
      "Vehicle storage facilities",
    ],
    faqs: [
      {
        question: "Does California require garage keepers insurance?",
        answer:
          "California does not require garage keepers coverage to register with the Bureau of Automotive Repair, but many shops, dealers, landlords, and customers expect it. One damaged customer vehicle can cost far more than years of premium.",
      },
      {
        question: "Does my commercial auto policy cover customer cars?",
        answer:
          "Usually no. Commercial auto covers vehicles your business owns, leases, rents, or hires. Customer vehicles in your care are a separate exposure that calls for garage keepers coverage.",
      },
    ],
  },
  {
    slug: "inland-marine-insurance",
    name: "Inland Marine Insurance",
    icon: "/cruise.png",
    short:
      "Protect movable property, tools, equipment, and goods while in transit or stored off-site.",
    metaTitle: "Inland Marine Insurance for Tools, Cargo & Equipment",
    metaDescription:
      "Cover tools, cargo, equipment, and goods in transit with inland marine insurance. G2 Insurance helps Ontario, CA and Inland Empire businesses find the right coverage.",
    intro:
      "Inland Marine Insurance protects business property that moves — tools, equipment, cargo, and goods in transit, on job sites, at trade shows, or temporarily stored in someone else's care. If your work takes property off your premises, your property policy may leave gaps; inland marine helps fill them.",
    covered: [
      {
        title: "Tools & contractor's equipment",
        description: "Coverage for tools and equipment on the job site, in transit, or in storage.",
      },
      {
        title: "Goods in transit",
        description: "Cargo and shipments while being transported by truck or another carrier.",
      },
      {
        title: "Equipment & technology",
        description:
          "Computers, cameras, medical devices, and specialty equipment used off-premises.",
      },
      {
        title: "Customers' property",
        description:
          "Property of customers temporarily in your care, such as items being stored, cleaned, or repaired.",
      },
    ],
    whoNeeds: [
      "Contractors and trades",
      "Truckers and freight brokers",
      "Wholesalers and distributors",
      "Photographers and media crews",
      "Event and rental companies",
      "Repair, cleaning, and specialty services",
    ],
    faqs: [
      {
        question: "What's the difference between inland marine and commercial property?",
        answer:
          "Commercial property covers property at your listed location. Inland marine covers mobile property and goods in transit or at off-site locations — the things that are hardest to pin to one address.",
      },
      {
        question: "Can I cover a single shipment?",
        answer:
          "Depending on the carrier, we can arrange trip-specific or annual coverage for shipments and equipment. Call us with the value and route, and we'll walk you through the options.",
      },
    ],
  },
  {
    slug: "professional-liability",
    name: "Professional Liability / Errors & Omissions",
    icon: "/suit-and-tie.png",
    short:
      "Defend against claims of mistakes, negligence, or omissions in the professional services you provide.",
    metaTitle: "Professional Liability & E&O Insurance in Ontario, CA",
    metaDescription:
      "Errors and omissions insurance for consultants, agents, and service businesses in Ontario, CA. Defend claims of professional mistakes and omissions. Get a quote.",
    intro:
      "Professional Liability Insurance — also called Errors & Omissions — protects your business when a client claims your services, advice, or work was negligent, made a mistake, or failed to deliver as promised. It can cover legal defense costs and settlements, even when the claim is groundless.",
    covered: [
      {
        title: "Negligent acts & errors",
        description:
          "Claims that a mistake or oversight in your professional services caused a client to lose money.",
      },
      {
        title: "Omissions",
        description: "Claims that something your business failed to do led to a client's financial loss.",
      },
      {
        title: "Legal defense costs",
        description:
          "Attorney fees, court costs, and expert expenses defending a covered claim — even if you're cleared.",
      },
      {
        title: "Claims-made protection",
        description:
          "Most E&O policies cover claims made during the policy period, so continuous coverage matters. We'll help you manage renewals.",
      },
    ],
    whoNeeds: [
      "Consultants and advisors",
      "Real estate agents and brokers",
      "Designers, marketers, and IT firms",
      "Accountants and bookkeepers",
      "Therapists, trainers, and licensed professionals",
      "Any business that sells expertise or services",
    ],
    faqs: [
      {
        question: "Is professional liability required in California?",
        answer:
          "Some professions and licensing boards require E&O insurance, and many clients and contracts now ask for proof of coverage. Even when it isn't mandated, it protects your reputation and finances from a single dispute.",
      },
      {
        question: "Does general liability cover professional mistakes?",
        answer:
          "No. General liability responds to bodily injury and property damage to third parties. Professional liability covers financial loss caused by errors or omissions in the services you provide.",
      },
    ],
  },
  {
    slug: "workers-compensation",
    name: "Workers Compensation",
    icon: "/worker.png",
    short:
      "Cover medical care, rehabilitation, and lost wages when employees are injured or become ill on the job.",
    metaTitle: "Workers Compensation Insurance in Ontario, CA",
    metaDescription:
      "California workers' compensation coverage for employers. Protect your employees and your business. Independent broker serving Ontario and the Inland Empire.",
    intro:
      "Workers' Compensation Insurance covers employees who are injured or become ill because of their job. It helps pay for medical treatment, rehabilitation, and a portion of lost wages, and it protects your business from related lawsuits — while California requires workers' comp for nearly all employers.",
    covered: [
      {
        title: "Medical care",
        description:
          "Doctor visits, hospitalization, surgery, prescriptions, and ongoing treatment for work-related injuries.",
      },
      {
        title: "Wage replacement",
        description:
          "Temporary disability and supplemental job displacement benefits for eligible employees.",
      },
      {
        title: "Permanent disability",
        description: "Benefits for employees with a lasting impairment from a covered injury.",
      },
      {
        title: "Employer's liability",
        description: "Protection for your business against certain job-injury lawsuits.",
      },
    ],
    whoNeeds: [
      "Any business with W-2 employees in California",
      "Contractors and construction",
      "Restaurants and retail",
      "Warehouses and logistics",
      "Automotive and repair shops",
      "Landscaping and agriculture",
    ],
    faqs: [
      {
        question: "Is workers' compensation required in California?",
        answer:
          "Yes. California requires nearly all employers to carry workers' compensation insurance for their employees. Penalties for being uninsured can be severe, including fines and personal liability for workplace injuries.",
      },
      {
        question: "Do owners or officers need to be included?",
        answer:
          "Sole proprietors and partners are generally excluded unless they elect coverage. Corporate officers and LLC members may be included or excluded depending on ownership. We'll help you confirm the right setup for your entities.",
      },
    ],
  },
  {
    slug: "commercial-auto",
    name: "Commercial Auto Insurance",
    icon: "/pretzel-truck.png",
    short:
      "Cover vehicles your business owns, leases, rents, or hires — from box trucks and vans to sedans and fleets.",
    metaTitle: "Commercial Auto & Fleet Insurance in Ontario, CA",
    metaDescription:
      "Commercial auto insurance for box trucks, vans, work trucks, and fleets. Cover liability, collision, and hired or non-owned use. Get a quote from G2 Insurance.",
    intro:
      "Commercial Auto Insurance covers vehicles your business owns, leases, rents, or hires. It can pay for injuries, damage to your vehicles, and damage you cause to someone else's property — whether you're running one delivery van or managing a fleet of box trucks and tractor-trailers.",
    covered: [
      {
        title: "Liability",
        description: "Bodily injury and property damage you cause to others while driving a business vehicle.",
      },
      {
        title: "Collision & comprehensive",
        description: "Damage to your own vehicles from collisions, theft, vandalism, fire, or weather.",
      },
      {
        title: "Uninsured motorist",
        description:
          "Protection when a driver who causes an accident has no insurance or not enough insurance.",
      },
      {
        title: "Hired & non-owned auto",
        description:
          "Coverage when employees drive their own vehicles for work or you rent a vehicle for business.",
      },
    ],
    whoNeeds: [
      "Trucking and delivery companies",
      "Contractors with work trucks and vans",
      "Sales and service fleets",
      "Businesses whose employees drive for work",
      "Equipment-heavy trades",
      "Any business that owns vehicles",
    ],
    faqs: [
      {
        question: "Does my personal auto policy cover my work vehicle?",
        answer:
          "Usually not if the vehicle is used primarily for business, is owned by the company, or is driven by employees. Relying on personal auto for business use can create a coverage gap.",
      },
      {
        question: "What if employees drive their own cars for work?",
        answer:
          "Hired and non-owned auto liability can protect your business when employees drive personal vehicles or rent cars for business errands. We can add it to most commercial auto or general liability policies.",
      },
    ],
  },
];

export function getCoverage(slug: string): Coverage | undefined {
  return coverages.find((coverage) => coverage.slug === slug);
}

export function getRelatedCoverages(slug: string, count = 3): Coverage[] {
  const index = coverages.findIndex((coverage) => coverage.slug === slug);
  if (index === -1) return coverages.slice(0, count);

  return Array.from({ length: Math.min(count, coverages.length - 1) }, (_, offset) => {
    return coverages[(index + offset + 1) % coverages.length];
  });
}
