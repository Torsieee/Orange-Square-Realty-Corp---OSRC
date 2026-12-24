// All text, links and media on the public site live here as defaults.
// The admin page edits a copy of this object and saves it (Supabase or this browser).
// Content below comes from the client's "Website Content" document.

const ADDRESS = '2nd Floor, Marjim’s Building, No. 27 Chestnut Street, Barangay San Andres, Greenwoods Executive Village, Area 4, Cainta, Rizal'

export const defaultContent = {
  company: 'Orange Square Realty Corporation',

  hero: {
    tagline: 'We Make Your Dream Home Happen',
    subtitle:
      'From finding the right property to completing your loan documents, we guide you through every step of becoming a homeowner.',
    videoTitle: 'See how owning a home can be simple',
    videoText: 'A short look at who we are and how we help Filipino families move into a home of their own.',
    videoUrl: '',
    videoPoster: '',
  },

  productsIntro: {
    title: 'Properties we market',
    text: 'House and lot packages, residential lots and condominium units from our accredited developers, subject to availability.',
  },

  products: [
    { icon: 'house', title: 'House and lot packages', text: 'Carefully selected house-and-lot packages from our accredited developers, suited to your needs and budget.' },
    { icon: 'land', title: 'Residential lots', text: 'Lots only, for buyers who want to build their own home, their own way.' },
    { icon: 'building', title: 'Condominium units', text: 'Condominium units from accredited developers, with options that fit your financial capacity.' },
  ],

  accredited: {
    title: 'Our accredited developers',
    text: 'Every house-and-lot package, residential lot and condominium unit we offer comes from a developer we are accredited with.',
    items: [
      { name: 'Sta. Lucia Land, Inc.', type: 'In property selling', logo: '', link: '', projects: '' },
      { name: 'Haustalk, Inc.', type: 'In loans and mortgage processing', logo: '', link: '', projects: '' },
      { name: 'Bria Homes, Inc.', type: 'In loans and mortgage processing', logo: '', link: '', projects: '' },
      { name: 'Family Homes, Inc.', type: 'In loans and mortgage processing', logo: '', link: '', projects: '' },
      { name: 'Property Company of Friends, Inc.', type: 'In loans and mortgage processing', logo: '', link: '', projects: '' },
    ],
  },

  about: {
    description: [
      'Orange Square Realty Corporation (OSRC) was incorporated on October 7, 2023, with the primary purpose of making homeownership more accessible through the sale of carefully selected house-and-lot packages, residential lots, and condominium units from accredited developers. Its property offerings aim to provide homebuyers with options suited to their needs and financial capabilities.',
      'As a complementary business, OSRC also provides outsourced sales documentation and mortgage processing services, particularly for housing loans both with the Pag-IBIG Fund and banking institutions, supporting accredited developers in streamlining their sales and loan documentation processes.',
      'The company’s logo reflects its identity and values. The house symbol represents the dream of homeownership, while the orange color signifies affordable and accessible property offerings. The square symbolizes fairness, stability, and balance, reflecting the company’s commitment to honest and transparent dealings with customers, developers, and business partners.',
      `OSRC is located at ${ADDRESS}.`,
      'Guided by integrity, professionalism, and genuine care, OSRC remains committed to making homeownership simpler and more achievable while building lasting partnerships and delivering reliable services.',
      'At OSRC, We Make Your Dream Home Happen.',
    ].join('\n\n'),
    mission:
      'To make homeownership simpler and more rewarding through carefully selected property offerings, seamless sales and mortgage services, and reliable outsourced solutions for our business partners, delivered with professionalism, personal care, and trusted partnerships.',
    vision: 'Making the dream of homeownership possible, one family at a time.',
    objectives: [
      'Integrity: We uphold honesty, transparency, and fairness.',
      'Customer commitment: We put people first and serve with genuine care.',
      'Excellence: We deliver quality service with professionalism and efficiency.',
      'Reliability: We honor our commitments and deliver on our promises.',
      'Partnership: We build lasting relationships through trust and collaboration.',
    ],
  },

  services: [
    {
      title: 'Sales of real estate products',
      text: 'We market and sell properties from our accredited developers, so you can choose what suits your needs and budget.',
      points: [
        'House and lot packages',
        'Lots only',
        'Condominium units',
        'Projects from accredited developers',
      ],
    },
    {
      title: 'Sales and mortgage documentation for homebuyers',
      text: 'Buying a home comes with paperwork. We keep it organized and explain each step so nothing gets missed.',
      points: [
        'Real estate sales',
        'Sales documentation',
        'Pag-IBIG housing loan processing',
        'Bank financing assistance',
        'Title transfer and registration',
      ],
    },
    {
      title: 'Outsourced services for developers and business partners',
      text: 'We help developers and financial institutions streamline their sales documentation and housing loan processing.',
      points: [
        'Outsourced sales documentation',
        'Mortgage and loan processing',
        'Title transfer and consolidation',
        'Pag-IBIG project accreditation consultancy',
        'Project appraisal assistance',
        'Housing loan account takeout assistance',
      ],
    },
  ],

  steps: [
    { title: 'Tell us what you need', text: 'Share your budget, preferred location and the size of your family.' },
    { title: 'Choose a property', text: 'We shortlist options from our accredited developers and arrange site visits.' },
    { title: 'Reserve your home', text: 'Secure your pick with a reservation. We explain the reservation fee and payment terms set by the developer.' },
    { title: 'Complete loan documents', text: 'We prepare your Pag-IBIG or bank requirements and follow up on your application.' },
    { title: 'Move in', text: 'Your developer sets the turnover schedule, and we stay available for your questions.' },
  ],

  partner: {
    title: 'Partner with us',
    tagline: 'Your trusted partner in real estate sales and mortgage processing.',
    text: 'We provide reliable and professional outsourced services to real estate developers and business partners, helping streamline sales documentation, housing loan processing, and related administrative requirements.',
    whyTitle: 'Why partner with us?',
    points: [
      'Experienced real estate and housing finance professionals',
      'Knowledge of Pag-IBIG and bank financing requirements and loan processing',
      'Efficient documentation and processing',
      'Reliable account monitoring and coordination',
      'Commitment to service quality and timely delivery',
    ],
  },

  team: [
    {
      name: 'Purita M. Bautista',
      role: 'President',
      bio: 'An MBA graduate majoring in Financial Management, Ms. Bautista brings over 30 years of experience with the Pag-IBIG Fund, retiring as Vice President for Housing in the National Capital Region. She subsequently served as Vice President for End-User Financing at PCFI, handling bank and Pag-IBIG housing borrowers. Drawing on her extensive industry experience, she founded OSRC to make homeownership more accessible and provide reliable real estate and mortgage services.',
      photo: `${import.meta.env.BASE_URL}team/purita.jpg`,
    },
    {
      name: 'Danny C. Bautista',
      role: 'Chief Operating Officer',
      bio: 'An MBA graduate majoring in Financial Management and a Licensed Real Estate Broker, Mr. Bautista brings over 30 years of experience in the real estate industry, having worked with Filinvest Land, Metro Asia Resource Corporation, Micara Land, and PCFI. His expertise spans project accounting, land taxation and registration, credit management, sales and loan documentation, customer service, and end-user financing through Pag-IBIG Fund and banks. He recently retired as Vice President for Client Servicing at PCFI and is also a faculty member of ICCT Colleges, teaching Real Estate Management courses.',
      photo: `${import.meta.env.BASE_URL}team/danny.jpg`,
    },
    {
      name: 'John Carlo B. De Jesus',
      role: 'Finance Officer',
      bio: 'An MBA graduate majoring in Financial Management, Mr. De Jesus brings over 10 years of experience in the real estate industry, having worked with Micara Land, PCFI, and Raemulan Lands Inc. His professional experience covers credit management, customer service, and property management, contributing to efficient operations and effective client relations.',
      photo: `${import.meta.env.BASE_URL}team/jc.jpg`,
    },
    {
      name: 'Mervin John M. Dapitan',
      role: 'Loans and Documentation Officer',
      bio: 'A Bachelor of Science in Accountancy graduate, Mr. Dapitan brings 8 years of experience in the real estate industry, having worked with PCFI and Raemulan Lands Inc. His expertise includes customer servicing, end-user financing, and property management, contributing to efficient operations and responsive client service.',
      photo: `${import.meta.env.BASE_URL}team/mervin.jpg`,
    },
  ],

  contact: {
    address: ADDRESS,
    phone: '+63 956 884 3373',
    email: 'Customerservice@osrc-ph.com',
    hours: 'Monday to Friday, 8:00 AM to 6:00 PM',
    maps: 'https://www.google.com/maps/place/Orange+Square+Realty+Corporation+Inc/@14.5568161,121.0992271,17z/data=!3m1!4b1!4m6!3m5!1s0x3397c70028095a3d:0x6ec10b8a613f6464!8m2!3d14.556811!4d121.104098!16s%2Fg%2F11p1f51zgz',
    facebook: 'https://www.facebook.com/',
    instagram: 'https://www.instagram.com/',
    youtube: 'https://www.youtube.com/',
    tiktok: 'https://www.tiktok.com/',
    twitter: 'https://x.com/',
    threads: 'https://www.threads.com/',
  },

  // Answers: blank line = new paragraph; lines starting with "- " = bullet list.
  faqs: [
    { q: 'What is Orange Square Realty Corporation?', a: 'Orange Square Realty Corporation is a real estate services company engaged in the marketing and sale of residential properties from accredited real estate developers. We also provide outsourced sales documentation and housing mortgage processing services for Pag-IBIG Fund and various banks.\n\nWe are committed to making property acquisition easier through professional assistance, efficient documentation, and reliable customer service.' },
    { q: 'What products and services do you offer?', a: 'We offer the following products and services:\n\n- Sale of house-and-lot properties.\n- Sale of residential lots.\n- Sale of condominium units.\n- Sales documentation and coordination.\n- Pag-IBIG housing loan documentation and processing assistance.\n- Bank housing loan documentation and processing assistance.\n- Coordination with developers, buyers, and financing institutions.' },
    { q: 'Do you develop or construct the properties you sell?', a: 'No. We market and facilitate the sale of properties offered by our accredited real estate developers. Property development, construction, project delivery, and turnover are the responsibilities of the respective developers.' },
    { q: 'Why should I transact with Orange Square Realty Corporation?', a: 'We provide more than property selling services. We assist buyers throughout the purchasing journey, from property selection and sales documentation to housing loan application and processing coordination.\n\nOur goal is to make your homeownership journey more convenient, organized, and worry-free.' },
    { q: 'What types of properties can I purchase through Orange Square Realty Corporation?', a: 'You may choose from various residential property offerings, including:\n\n- House and lot packages.\n- Residential lots.\n- Condominium units.\n\nThese properties are offered by our accredited developers and are subject to availability.' },
    { q: 'How do I inquire about available properties?', a: 'You may contact us through our website, Facebook page, telephone, or other available communication channels. Simply provide your preferred location, property type, and estimated budget so our team can recommend suitable property options.' },
    { q: 'Can I choose a property based on my preferred location and budget?', a: 'Absolutely! We can assist you in exploring available properties based on your preferred location, budget, property type, and financing capacity.' },
    { q: 'How do I reserve a property?', a: 'Once you have selected a property, our representative will guide you through the reservation requirements, applicable reservation fee, payment arrangements, and necessary documentation.\n\nReservation procedures and fees vary depending on the developer and project.' },
    { q: 'Is the reservation fee refundable?', a: 'Refundability depends on the developer’s reservation policy, the terms of the reservation agreement, and applicable laws and regulations. We recommend reviewing the reservation terms carefully before making any payment.' },
    { q: 'Can I purchase a property even if I am currently renting?', a: 'Yes! You do not need to own a property or have previously purchased a home to qualify as a buyer. What matters is your financial capacity and ability to comply with the developer’s and financing institution’s requirements.' },
    { q: 'Can I purchase a property through Pag-IBIG housing financing?', a: 'Yes. Qualified Pag-IBIG Fund members may apply for a housing loan to purchase an eligible residential property from an accredited developer, subject to Pag-IBIG’s membership, eligibility, property, and credit requirements.' },
    { q: 'Who is qualified to apply for a Pag-IBIG housing loan?', a: 'Generally, applicants must satisfy Pag-IBIG Fund’s membership, contribution, age, income, and other eligibility requirements. They must also meet the Fund’s credit evaluation and property requirements.\n\nOur team can help assess your initial qualifications and guide you through the application process.' },
    { q: 'What documents are required for a Pag-IBIG housing loan application?', a: 'Requirements may vary depending on the applicant’s employment status and circumstances. Common requirements include:\n\n- Pag-IBIG Membership Identification Number (MID).\n- Completed housing loan application form.\n- Valid government-issued identification cards.\n- Proof of income, such as Certificate of Employment and Compensation or payslips.\n- Business or financial documents for self-employed applicants.\n- Civil status documents, when applicable.\n- Other documents that may be required by Pag-IBIG Fund.' },
    { q: 'How much can I borrow from Pag-IBIG Fund?', a: 'The approved loan amount depends on several factors, including your income, capacity to pay, loan term, applicable Pag-IBIG lending limits, and the appraised value of the property.\n\nThe actual loan amount will be determined by Pag-IBIG Fund after evaluation.' },
    { q: 'How long does Pag-IBIG housing loan processing take?', a: 'Processing time depends on the completeness of the submitted documents, verification requirements, property appraisal, and Pag-IBIG’s evaluation and approval procedures.\n\nWe help facilitate documentation and coordinate follow-ups to promote a smoother processing experience.' },
    { q: 'Can I apply for a Pag-IBIG housing loan if I am self-employed?', a: 'Yes. Self-employed individuals may apply, provided they meet Pag-IBIG’s eligibility and income verification requirements. Supporting documents may include business permits, income tax returns, financial statements, and other proof of income.' },
    { q: 'Can an overseas Filipino worker (OFW) apply for a Pag-IBIG housing loan?', a: 'Yes. Qualified OFWs may apply for a Pag-IBIG housing loan, subject to the Fund’s eligibility and documentary requirements.\n\nOur team can assist in coordinating the necessary documentation, including arrangements for authorized representatives when applicable.' },
    { q: 'Can I purchase a property through bank financing?', a: 'Yes. We assist buyers who prefer to finance their property acquisition through participating banks, subject to the bank’s accreditation, loan requirements, and credit approval.' },
    { q: 'What are the usual requirements for a bank housing loan?', a: 'Requirements vary depending on the bank and the applicant’s employment or business status. Common documents include:\n\n- Completed bank loan application form.\n- Valid government-issued IDs.\n- Certificate of Employment and Compensation.\n- Latest payslips.\n- Income Tax Return, when required.\n- Bank statements, when required.\n- Business permits and financial documents for self-employed applicants.\n- Other supporting documents required by the bank.' },
    { q: 'What is the difference between Pag-IBIG and bank housing loans?', a: 'Both provide financing options for property acquisition, but they differ in lending policies, interest rates, loan terms, eligibility requirements, and evaluation procedures.\n\nWe can help you understand the general requirements of each option so you can determine which financing arrangement may be more suitable for your circumstances.' },
    { q: 'Can I apply for both Pag-IBIG and bank financing?', a: 'You may explore both financing options before deciding which one to pursue. However, the same property purchase should ultimately proceed under the financing arrangement accepted by the developer and approved by the financing institution.' },
    { q: 'What is sales documentation?', a: 'Sales documentation involves preparing, collecting, reviewing, and facilitating the documents necessary to complete a property purchase.\n\nThis may include reservation documents, contracts, buyer information sheets, and other requirements prescribed by the developer.' },
    { q: 'What is mortgage documentation?', a: 'Mortgage documentation involves preparing, organizing, reviewing, and facilitating the documents required for a housing loan application and its subsequent approval and loan takeout.\n\nThis includes coordination with buyers, developers, Pag-IBIG Fund, and banks.' },
    { q: 'Do you assist buyers in completing their loan application documents?', a: 'Yes. We guide buyers in completing the necessary forms, gathering supporting documents, and complying with the documentary requirements of Pag-IBIG Fund or the selected bank.' },
    { q: 'Do you guarantee approval of housing loan applications?', a: 'No. Housing loan approval is the sole responsibility of Pag-IBIG Fund or the concerned bank. However, we help ensure that applications are properly documented, complete, and submitted in accordance with the financing institution’s requirements.' },
    { q: 'What happens if my loan application is disapproved?', a: 'If your application is disapproved, we can help you understand the possible reasons for disapproval based on the information provided by the financing institution and coordinate with the developer regarding available options.\n\nDepending on the circumstances, you may consider submitting additional documents, addressing the identified concerns, or exploring alternative financing arrangements.' },
    { q: 'Can you assist in processing housing loans even if I already selected a property from a developer?', a: 'Yes. Subject to the developer’s engagement arrangements with our company, we can provide assistance with sales and mortgage documentation for qualified property accounts.' },
    { q: 'What payments should I expect when purchasing a property?', a: 'Depending on the project and payment arrangement, buyers may be required to pay:\n\n- Reservation fee.\n- Down payment or equity.\n- Monthly amortization during the equity period.\n- Other applicable charges and fees.\n- Monthly loan amortization after loan takeout.\n\nThe actual amounts and payment schedules depend on the developer’s approved selling price and payment terms.' },
    { q: 'What happens after my Pag-IBIG or bank housing loan is approved?', a: 'Once your housing loan is approved, you will be guided through the next steps, which may include signing the required loan contracts, completing post-approval requirements, complying with the developer’s requirements, and facilitating the loan takeout process.' },
    { q: 'What is loan takeout?', a: 'Loan takeout refers to the release of the approved housing loan proceeds by Pag-IBIG Fund or the bank to the developer, subject to the completion of all required documents and conditions.' },
    { q: 'When can I expect to receive my property?', a: 'Property turnover depends on the developer’s construction schedule, project completion, fulfillment of contractual obligations, and applicable turnover requirements.\n\nYour assigned developer will provide the specific turnover schedule and guidelines.' },
    { q: 'Will Orange Square Realty Corporation assist me after my loan is approved?', a: 'Yes. We provide coordination and documentation assistance during the relevant stages of the transaction, including post-approval requirements and loan takeout documentation, depending on the scope of our engagement.' },
    { q: 'Can I monitor the status of my housing loan application?', a: 'Yes. You may contact our team for updates on your account. We coordinate with the concerned parties and provide available information regarding the progress of your application.' },
    { q: 'Can I authorize someone to process or sign documents on my behalf?', a: 'In certain circumstances, an authorized representative or Attorney-in-Fact may act on your behalf, subject to the requirements of the developer and financing institution. Appropriate authorization documents, such as a Special Power of Attorney, may be required.' },
    { q: 'How can I get in touch with Orange Square Realty Corporation?', a: 'You may reach us through our website’s inquiry form, official social media pages, email, or contact numbers. Our team will be happy to assist you with your property inquiries and documentation concerns.' },
  ],
}

const isObj = (v) => v && typeof v === 'object' && !Array.isArray(v)

// Objects merge key by key; arrays and values from `over` replace the default.
export function mergeContent(base, over) {
  if (over === undefined || over === null) return base
  if (!isObj(base) || !isObj(over)) return over
  const out = { ...base }
  for (const k of Object.keys(over)) out[k] = isObj(base[k]) ? mergeContent(base[k], over[k]) : over[k]
  return out
}

export const iconKeys = ['house', 'building', 'land', 'townhouse', 'construction', 'store']

// Splits admin text into blocks: bullet lists ("- item") and paragraphs.
export function parseBlocks(text) {
  return String(text || '')
    .split(/\n\s*\n/)
    .map((b) => b.trim())
    .filter(Boolean)
    .map((b) => {
      const lines = b.split('\n').map((l) => l.trim()).filter(Boolean)
      return lines.every((l) => l.startsWith('- '))
        ? { type: 'list', items: lines.map((l) => l.slice(2)) }
        : { type: 'p', text: lines.join(' ') }
    })
}
