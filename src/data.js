const data = [
    {
        "Industry": "Aerospace & Defense",
        "Description": "Engineering for aircraft, spacecraft, defense, and surveillance systems.",
        "Common Observable Behaviors": "Attention to detail, operational efficiency, team collaboration.",
        "Example Companies": "HAL, Boeing India",
        "Example Roles": "Aerospace Engineer, Defense Analyst, Systems Engineer, Avionics Technician",
        "ImageUrl": "/assets/images/png/competency-framework/industries/aerospace_and_defense_qkkoge.png"
    },
    {
        "Industry": "Automobile & Electric Vehicles (EV)",
        "Description": "Automotive engineering, EV technology, and battery innovation.",
        "Common Observable Behaviors": "Precision in diagnostics, technical problem-solving, safety compliance.",
        "Example Companies": "Tata Motors, Mahindra Electric, Ather Energy",
        "Example Roles": "Mechanical Engineer, EV Battery Specialist, Automotive Designer, Quality Inspector",
        "ImageUrl": "/assets/images/png/competency-framework/industries/automobile_and_electric_vehicles__ev_z4qmll.png"
    },
    {
        "Industry": "Automotive Components",
        "Description": "Production of vehicle parts, systems, and accessories for automobile manufacturers",
        "ImageUrl": "/assets/images/png/competency-framework/industries/automotive_components_q7u0km.jpg"
    },
    {
        "Industry": "Banking",
        "Description": "Financial services, wealth management, loan processing, and digital banking.",
        "Common Observable Behaviors": "Attention to detail, analytical thinking, compliance adherence, customer service.",
        "Example Companies": "State Bank of India, HDFC Bank, ICICI Bank",
        "Example Roles": "Loan Officer, Relationship Manager, Data Analyst (Banking), Compliance Officer",
        "ImageUrl": "/assets/images/png/competency-framework/industries/banking_h6y8ss.png"
    },
    {
        "Industry": "Agriculture & Agritech",
        "Description": "Agricultural technology, smart farming, food processing, and supply chain.",
        "Common Observable Behaviors": "Precision, resource management, environmental awareness.",
        "Example Companies": "Ninjacart, AgroStar, DeHaat",
        "Example Roles": "Agronomist, Farm Manager, Food Technologist, Data Analyst (Agritech)",
        "ImageUrl": "/assets/images/png/competency-framework/industries/agriculture_and_agritech_owthu0.png"
    },
    {
        "Industry": "Chemical & Petrochemical",
        "Description": "Chemical production, petrochemical processing, and raw material refinement.",
        "Common Observable Behaviors": "Compliance, precision, environmental safety adherence.",
        "Example Companies": "Reliance Industries, Indian Oil, Bharat Petroleum",
        "Example Roles": "Chemical Engineer, Process Technician, Environmental Safety Officer, Lab Technician",
        "ImageUrl": "/assets/images/png/competency-framework/industries/chemical_and_petrochemical_psljli.png"
    },
    {
        "Industry": "Construction & Civil Engineering",
        "Description": "Infrastructure development, building design, and construction management.",
        "Common Observable Behaviors": "Project management, safety adherence, planning.",
        "Example Companies": "Larsen & Toubro, Shapoorji Pallonji, GMR Group",
        "Example Roles": "Civil Engineer, Site Supervisor, Structural Engineer, Construction Project Manager",
        "ImageUrl": "/assets/images/png/competency-framework/industries/construction_and_civil_engineering_dfwlub.png"
    },
    {
        "Industry": "E-commerce & Retail",
        "Description": "Online shopping, retail operations, and supply chain management.",
        "Common Observable Behaviors": "Process efficiency, customer focus, adaptability.",
        "Example Companies": "Flipkart, Amazon India",
        "Example Roles": "Product Manager, Supply Chain Analyst, Inventory Manager, Customer Experience Specialist",
        "ImageUrl": "/assets/images/png/competency-framework/industries/e-commerce_and_retail_v9sghn.png"
    },
    {
        "Industry": "Education & EdTech",
        "Description": "Digital learning solutions, virtual classrooms, and online education.",
        "Common Observable Behaviors": "Innovation, adaptability, technical proficiency.",
        "Example Companies": "BYJU'S, Unacademy, Vedantu",
        "Example Roles": "Curriculum Developer, Instructional Designer, Content Developer, UX Designer (EdTech)",
        "ImageUrl": "/assets/images/png/competency-framework/industries/education_technology__edtech_t8rhta.png"
    },
    {
        "Industry": "Engineering & Manufacturing",
        "Description": "Robotics, smart machinery, production optimization, and automation.",
        "Common Observable Behaviors": "Efficiency, safety compliance, mechanical troubleshooting.",
        "Example Companies": "Ashok Leyland, Godrej Group",
        "Example Roles": "Automation Engineer, Production Manager, Robotics Technician, Quality Engineer",
        "ImageUrl": "/assets/images/png/competency-framework/industries/manufacturing_and_industrial_automation_lotfzc.png"
    },
    {
        "Industry": "Financial Services & Fintech",
        "Description": "Digital payments, online banking, insurance, and financial technology.",
        "Common Observable Behaviors": "Analytical skills, compliance adherence, data-driven decisions.",
        "Example Companies": "Paytm, Zerodha, Razorpay",
        "Example Roles": "Financial Analyst, Risk Manager, Product Manager (Fintech), Compliance Officer",
        "ImageUrl": "/assets/images/png/competency-framework/industries/financial_services_and_fintech_psqfok.png"
    },
    {
        "Industry": "Food & Beverage",
        "Description": "Food processing, beverage production, and food retail.",
        "Common Observable Behaviors": "Quality control, safety compliance, customer service.",
        "Example Companies": "Nestle India, Amul, ITC Foods",
        "Example Roles": "Quality Assurance Specialist, Production Manager, Food Technologist, Supply Chain Coordinator",
        "ImageUrl": "/assets/images/png/competency-framework/industries/food_and_beverage_auhq1x.png"
    },
    {
        "Industry": "Gems & Jewelry",
        "Description": "Crafting and trading precious stones and metals into ornamental pieces and luxury accessories.",
        "ImageUrl": "/assets/images/png/competency-framework/industries/gems_and_jewelry_snf5qn.jpg"
    },
    {
        "Industry": "Healthcare & Biotechnology",
        "Description": "Medical equipment, biotech research, diagnostics, and pharmaceuticals.",
        "Common Observable Behaviors": "Precision, protocol adherence, analytical thinking.",
        "Example Companies": "Dr. Reddy’s, Cipla, Biocon",
        "Example Roles": "Biomedical Engineer, Lab Technician, Clinical Researcher, Biotechnologist",
        "ImageUrl": "/assets/images/png/competency-framework/industries/healthcare_and_biotechnology_gq6rva.png"
    },
    {
        "Industry": "Hospitality & Tourism",
        "Description": "Accommodation, travel booking, customer experience, and tourism management.",
        "Common Observable Behaviors": "Adaptability, customer service, efficiency.",
        "Example Companies": "OYO, Indian Hotels Company (Taj), MakeMyTrip",
        "Example Roles": "Guest Relations Manager, Travel Consultant, Event Planner, Hospitality Operations Manager",
        "ImageUrl": "/assets/images/png/competency-framework/industries/hospitality_and_tourism_rfbsd3.png"
    },
    {
        "Industry": "Information Technology (IT) & Software",
        "Description": "Software development, cybersecurity, data science, and IT services.",
        "Common Observable Behaviors": "Problem-solving, analytical thinking, attention to detail.",
        "Example Companies": "JP Morgan, Persistent Systems",
        "Example Roles": "Software Developer, Data Scientist, Cybersecurity Analyst, IT Project Manager",
        "ImageUrl": "/assets/images/png/competency-framework/industries/information_technology__it____software_jrza8a.png"
    },
    {
        "Industry": "Insurance",
        "Description": "Insurance solutions, underwriting, claims management, and digital insurance services.",
        "Common Observable Behaviors": "Risk assessment, attention to detail, compliance.",
        "Example Companies": "LIC, ICICI Lombard, HDFC Ergo",
        "Example Roles": "Underwriter, Claims Adjuster, Actuarial Analyst, Customer Service Representative",
        "ImageUrl": "/assets/images/png/competency-framework/industries/insurance_ejyzjh.png"
    },
    {
        "Industry": "Logistics & Supply Chain",
        "Description": "Warehousing, distribution, logistics technology, and delivery systems.",
        "Common Observable Behaviors": "Process efficiency, punctuality, problem-solving.",
        "Example Companies": "Blue Dart, Delhivery, DHL India",
        "Example Roles": "Logistics Coordinator, Supply Chain Analyst, Operations Manager, Warehouse Supervisor",
        "ImageUrl": "/assets/images/png/competency-framework/industries/logistics_and_supply_chain_k9ifte.png"
    },
    {
        "Industry": "Media & Entertainment",
        "Description": "Content creation, digital media, broadcasting, and entertainment services.",
        "Common Observable Behaviors": "Creativity, collaboration, flexibility.",
        "Example Companies": "Netflix India, Zee Entertainment, Eros Now",
        "Example Roles": "Content Producer, Video Editor, Digital Marketing Specialist, Sound Engineer",
        "ImageUrl": "/assets/images/png/competency-framework/industries/media_and_entertainment_metsm1.png"
    },
    {
        "Industry": "Mining & Metals",
        "Description": "Extraction of minerals, metal processing, and distribution of raw materials.",
        "Common Observable Behaviors": "Safety adherence, resource management, precision.",
        "Example Companies": "Vedanta, Hindalco, NMDC",
        "Example Roles": "Mining Engineer, Geologist, Metallurgist, Safety Supervisor",
        "ImageUrl": "/assets/images/png/competency-framework/industries/mining_and_metals_ymczkk.png"
    },
    {
        "Industry": "Oil & Gas",
        "Description": "Exploration, extraction, refining, and distribution of petroleum products and natural gas.",
        "ImageUrl": "/assets/images/png/competency-framework/industries/oil_and_gas_rp7bpr.jpg"
    },
    {
        "Industry": "Pharmaceuticals",
        "Description": "Drug development, R&D, production, and distribution of medicines.",
        "Common Observable Behaviors": "Compliance, precision in lab work, record-keeping accuracy.",
        "Example Companies": "Sun Pharma, Lupin, Dr. Reddy’s",
        "Example Roles": "Pharmacist, Quality Assurance Specialist, Production Chemist, R&D Scientist",
        "ImageUrl": "/assets/images/png/competency-framework/industries/pharmaceuticals_t0isdp.png"
    },
    {
        "Industry": "Professional & Business Services",
        "Description": " Consulting, accounting, legal, marketing, and management services for organizations.",
        "ImageUrl": "/assets/images/png/competency-framework/industries/prefessional_and_business_services_uihuie.jpg"
    },
    {
        "Industry": "Real Estate & Property Development",
        "Description": "Property development, residential and commercial real estate services.",
        "Common Observable Behaviors": "Planning, client management, compliance adherence.",
        "Example Companies": "DLF, Prestige Group, Godrej Properties",
        "Example Roles": "Real Estate Agent, Property Manager, Urban Planner, Sales Executive",
        "ImageUrl": "/assets/images/png/competency-framework/industries/real_estate_and_property_development_uktdal.png"
    },
    {
        "Industry": "Renewable Energy",
        "Description": "Solar, wind, hydro, and alternative energy solutions.",
        "Common Observable Behaviors": "Environmental awareness, teamwork, technical troubleshooting.",
        "Example Companies": "ReNew Power, Tata Power Solar, Adani Green Energy",
        "Example Roles": "Solar Engineer, Wind Turbine Technician, Energy Analyst, Environmental Engineer",
        "ImageUrl": "/assets/images/png/competency-framework/industries/renewable_energy_qxosac.png"
    },
    {
        "Industry": "Telecommunications",
        "Description": "Network infrastructure, digital communications, and data transfer systems.",
        "Common Observable Behaviors": "Precision in troubleshooting, protocol adherence, technical decision-making.",
        "Example Companies": "Airtel, Reliance Jio",
        "Example Roles": "Network Engineer, Telecom Analyst, RF Engineer, Network Operations Manager",
        "ImageUrl": "/assets/images/png/competency-framework/industries/telecommunications_tflhtp.png"
    },
    {
        "Industry": "Textiles & Apparel",
        "Description": "Textile production, garment manufacturing, and retail apparel.",
        "Common Observable Behaviors": "Quality control, efficiency, design adaptability.",
        "Example Companies": "Raymond, Arvind Mills, Aditya Birla Fashion",
        "Example Roles": "Textile Designer, Quality Inspector, Production Supervisor, Fashion Merchandiser",
        "ImageUrl": "/assets/images/png/competency-framework/industries/textiles_and_apparel_vjpow7.png"
    },
    {
        "Industry": "Utilities",
        "Description": "Providing essential services like electricity, water, and gas for residential and commercial use.",
        "ImageUrl": "/assets/images/png/competency-framework/industries/utilities_sntlg7.jpg"
    },
    {
        "Industry": "Computer & Electronics",
        "Description": "Manufacturing electronic devices, semiconductors, and computer hardware components.",
        "ImageUrl": "/assets/images/png/competency-framework/industries/computer_and_electronics_mn8wqy.jpg"
    }
]

export default data